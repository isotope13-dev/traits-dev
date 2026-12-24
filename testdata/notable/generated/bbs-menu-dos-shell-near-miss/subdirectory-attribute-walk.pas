{ Regression near miss: subdirectory walk and attribute change, no menu file. }
program AttrWalk;
uses DOS;
var
  Info : SearchRec;
  F    : Text;

procedure Walk (Path : String);
begin
  Findfirst (Path + '\*.*',$10,Info);
  while DOSError = 0 do
  begin
    Setfattr (F,$20);
    Writeln (F,'D-');
    Findnext (Info);
  end;
end;

begin
  Walk ('C:');
end.
