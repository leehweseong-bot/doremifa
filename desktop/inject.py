# 데스크톱 프로그램용: 엑셀 기능을 프로그램 안에서 불러오고, 왼쪽 바 아래에 '긍정빛클래스로 가기'를 넣어요.
import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src,encoding='utf-8').read()
s=s.replace('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js','xlsx.full.min.js')
s=s.replace('<script defer src="/_vercel/insights/script.js"></script>','')
a='<div class="sidefoot"></div>'
assert s.count(a)==1
s=s.replace(a,'<div class="sidefoot"><a class="bisgo" href="https://p-bis.vercel.app/" target="_blank" title="긍정빛클래스로 가기"><img src="bis-icon-180.png" alt="" width="44" height="44"><span>긍정빛클래스로 가기</span></a></div>')
css='.sidefoot{grid-auto-flow:row;justify-items:center;gap:14px}.bisgo{display:grid;justify-items:center;gap:2px;color:#e8f0ec;text-decoration:none;padding:8px 10px;border-radius:10px}.bisgo:hover{background:rgba(255,255,255,.08)}.bisgo img{width:44px;height:44px;border-radius:10px}.bisgo span{font-size:14px;font-weight:700;color:#e8f0ec}\n'
i=s.rindex('</style>');s=s[:i]+css+s[i:]
open(dst,'w',encoding='utf-8').write(s)
