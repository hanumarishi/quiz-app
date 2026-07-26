const questions=[
{q:'HTML stands for?',o:['Hyper Text Markup Language','Home Tool','High Text','Hyper Transfer'],a:0},
{q:'CSS is used for?',o:['Database','Styling','Server','Compiler'],a:1},
{q:'JavaScript runs in?',o:['Browser','Printer','Monitor','Router'],a:0},
{q:'5+7=?',o:['10','12','14','15'],a:1},
{q:'Which stores key/value pairs?',o:['Array','Object','Loop','String'],a:1}
];
let i=0,score=0;
const quiz=document.getElementById('quiz');
function show(){
 if(i===questions.length){quiz.innerHTML=`<h3>Your Score: ${score}/${questions.length}</h3><button onclick="location.reload()">Restart</button>`;document.getElementById('next').style.display='none';return;}
 let q=questions[i];
 quiz.innerHTML=`<p><b>Q${i+1}. ${q.q}</b></p>`+q.o.map((x,n)=>`<label><input type="radio" name="ans" value="${n}"> ${x}</label>`).join('');
}
document.getElementById('next').onclick=()=>{
 let s=document.querySelector('input[name=ans]:checked');
 if(!s){alert('Select an answer');return;}
 if(Number(s.value)===questions[i].a)score++;
 i++;show();
};
show();