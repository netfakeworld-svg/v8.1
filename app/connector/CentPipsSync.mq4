//+------------------------------------------------------------------+
//| CentPipsSync.mq4  -  CentPips Tracker connector for MetaTrader 4  |
//| Writes your CLOSED trades to a local CSV file (Common\Files).     |
//| In MT4: Account History tab > right-click > All History (once).   |
//+------------------------------------------------------------------+
#property copyright "CentPips Academy"
#property version   "1.00"
#property strict

extern int InpDays     = 120;   // Days of history to export
extern int InpEverySec = 30;    // Refresh interval (seconds)

string FileNameNow() { return "centpips_trades_" + IntegerToString(AccountNumber()) + ".csv"; }
string TS(datetime t) { return TimeToString(t, TIME_DATE | TIME_SECONDS); }

void ExportHistory()
{
   int h = FileOpen(FileNameNow(), FILE_WRITE | FILE_CSV | FILE_ANSI | FILE_COMMON, ',');
   if(h == INVALID_HANDLE) return;
   FileWrite(h, "Time", "Position", "Symbol", "Type", "Volume", "Price", "S / L", "T / P", "Time", "Price", "Commission", "Swap", "Profit");
   datetime from = TimeCurrent() - (datetime)((long)InpDays * 86400);
   int total = OrdersHistoryTotal();
   for(int i = 0; i < total; i++)
   {
      if(!OrderSelect(i, SELECT_BY_POS, MODE_HISTORY)) continue;
      int ty = OrderType();
      if(ty != OP_BUY && ty != OP_SELL) continue;
      if(OrderCloseTime() == 0 || OrderCloseTime() < from) continue;
      FileWrite(h, TS(OrderOpenTime()), IntegerToString(OrderTicket()), OrderSymbol(), (ty == OP_BUY ? "buy" : "sell"),
                DoubleToString(OrderLots(), 2), DoubleToString(OrderOpenPrice(), 5), "", "",
                TS(OrderCloseTime()), DoubleToString(OrderClosePrice(), 5),
                DoubleToString(OrderCommission(), 2), DoubleToString(OrderSwap(), 2), DoubleToString(OrderProfit(), 2));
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
