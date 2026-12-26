{ Regression input: Pascal Write appends a DOS shell key to a BBS menu. }
program MenuWriteKey;
uses DOS;
var
  Info : SearchRec;
  F    : Text;
begin
  Findfirst ('C:\*.*',$10,Info);
  Assign (F, 'MAIN.MNU');
  Setfattr (F,$20);
  Append (F);
  Write (F,'D-');
  Close (F);
end.
