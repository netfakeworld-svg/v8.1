//+------------------------------------------------------------------+
//| CentPipsSync.mq5  -  CentPips Tracker connector for MetaTrader 5  |
//| Writes your CLOSED trades to a local CSV file (Common\Files).     |
//| No internet, no passwords. CentPips Tracker reads the file.       |
//+------------------------------------------------------------------+
#property copyright "CentPips Academy"
#property version   "1.00"
#property description "Exports closed positions to centpips_trades_<account>.csv for CentPips Tracker."

input int InpDays     = 120;  // Days of history to export
input int InpEverySec = 30;   // Refresh interval (seconds)

struct PosAgg
{
   ulong    id;
   string   symbol;
   int      type;        // 0 = buy, 1 = sell
   double   volume;
   datetime openTime;
   double   openPrice;
   datetime closeTime;
   double   closePrice;
   double   commission;
   double   swap;
   double   profit;
   bool     hasIn;
   bool     closed;
};

string FileNameNow() { return "centpips_trades_" + (string)AccountInfoInteger(ACCOUNT_LOGIN) + ".csv"; }
string TS(datetime t) { return TimeToString(t, TIME_DATE | TIME_SECONDS); }

int FindPos(PosAgg &a[], int n, ulong id)
{
   for(int i = n - 1; i >= 0; i--)
      if(a[i].id == id) return i;
   return -1;
}

void ExportHistory()
{
   datetime to   = TimeCurrent();
   datetime from = to - (datetime)((long)InpDays * 86400);
   if(!HistorySelect(from, to)) return;

   int total = HistoryDealsTotal();
   PosAgg a[];
   ArrayResize(a, 0);
   int n = 0;

   for(int i = 0; i < total; i++)
   {
      ulong tk = HistoryDealGetTicket(i);
      if(tk == 0) continue;
      long dtype = HistoryDealGetInteger(tk, DEAL_TYPE);
      if(dtype != DEAL_TYPE_BUY && dtype != DEAL_TYPE_SELL) continue;   // skip balance, credit, etc.
      ulong pid   = (ulong)HistoryDealGetInteger(tk, DEAL_POSITION_ID);
      long  entry = HistoryDealGetInteger(tk, DEAL_ENTRY);

      int k = FindPos(a, n, pid);
      if(k < 0)
      {
         ArrayResize(a, n + 1);
         k = n;
         n++;
         a[k].id = pid;
         a[k].symbol = HistoryDealGetString(tk, DEAL_SYMBOL);
         a[k].type = -1;
         a[k].volume = 0;
         a[k].openTime = 0;
         a[k].openPrice = 0;
         a[k].closeTime = 0;
         a[k].closePrice = 0;
         a[k].commission = 0;
         a[k].swap = 0;
         a[k].profit = 0;
         a[k].hasIn = false;
         a[k].closed = false;
      }
      a[k].commission += HistoryDealGetDouble(tk, DEAL_COMMISSION) + HistoryDealGetDouble(tk, DEAL_FEE);
      a[k].swap       += HistoryDealGetDouble(tk, DEAL_SWAP);
      a[k].profit     += HistoryDealGetDouble(tk, DEAL_PROFIT);

      if(entry == DEAL_ENTRY_IN)
      {
         a[k].hasIn = true;
         a[k].type = (dtype == DEAL_TYPE_BUY ? 0 : 1);
         a[k].openTime = (datetime)HistoryDealGetInteger(tk, DEAL_TIME);
         a[k].openPrice = HistoryDealGetDouble(tk, DEAL_PRICE);
      }
      else if(entry == DEAL_ENTRY_OUT || entry == DEAL_ENTRY_OUT_BY || entry == DEAL_ENTRY_INOUT)
      {
         a[k].closed = true;
         a[k].volume += HistoryDealGetDouble(tk, DEAL_VOLUME);
         a[k].closeTime = (datetime)HistoryDealGetInteger(tk, DEAL_TIME);
         a[k].closePrice = HistoryDealGetDouble(tk, DEAL_PRICE);
         if(!a[k].hasIn)   // position opened before the exported window
         {
            a[k].type = (dtype == DEAL_TYPE_BUY ? 1 : 0);
            a[k].openTime = a[k].closeTime;
            a[k].openPrice = a[k].closePrice;
         }
      }
   }

   int h = FileOpen(FileNameNow(), FILE_WRITE | FILE_CSV | FILE_ANSI | FILE_COMMON, ',');
   if(h == INVALID_HANDLE) return;
   FileWrite(h, "Time", "Position", "Symbol", "Type", "Volume", "Price", "S / L", "T / P", "Time", "Price", "Commission", "Swap", "Profit");
   for(int i = 0; i < n; i++)
   {
      if(!a[i].closed || a[i].type < 0) continue;
      if(PositionSelectByTicket(a[i].id)) continue;   // still (partly) open: wait until fully closed
      FileWrite(h, TS(a[i].openTime), (string)a[i].id, a[i].symbol, (a[i].type == 0 ? "buy" : "sell"),
                DoubleToString(a[i].volume, 2), DoubleToString(a[i].openPrice, 5), "", "",
                TS(a[i].closeTime), DoubleToString(a[i].closePrice, 5),
                DoubleToString(a[i].commission, 2), DoubleToString(a[i].swap, 2), DoubleToString(a[i].profit, 2));
   }
   FileClose(h);
}

int OnInit()
{
   EventSetTimer(MathMax(5, InpEverySec));
   ExportHistory();
   Comment("CentPips Sync is writing " + FileNameNow() + " (Common\\Files)");
   return(INIT_SUCCEEDED);
}

void OnDeinit(const int reason) { EventKillTimer(); Comment(""); }
void OnTimer() { ExportHistory(); }
void OnTick() { }
void OnTradeTransaction(const MqlTradeTransaction &trans, const MqlTradeRequest &request, const MqlTradeResult &result)
{
   if(trans.type == TRADE_TRANSACTION_DEAL_ADD) ExportHistory();
}
