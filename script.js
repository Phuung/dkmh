// =========================
// CẤU HÌNH
// =========================

const HEADER_HEIGHT = 50;

const PERIOD_WIDTH = 80;

const DAY_WIDTH = 120;

const ROW_HEIGHT = 45;



// =========================
// DOM
// =========================

const schedule =
    document.getElementById("schedule");


const subjectLayer =
    document.getElementById("subjectLayer");


const scheduleContainer =
    document.getElementById("scheduleContainer");



const addButton =
    document.getElementById("addSubject");


// Editor

const emptyEditor =
    document.getElementById("emptyEditor");


const editorContent =
    document.getElementById("editorContent");


const subjectName =
    document.getElementById("subjectName");


const subjectColor =
    document.getElementById("subjectColor");


const subjectSpan =
    document.getElementById("subjectSpan");


const deleteButton =
    document.getElementById("deleteSubject");




// =========================
// DỮ LIỆU
// =========================


let subjects = [];


let selectedSubject = null;


let selectedCard = null;



let idCounter = 1;





// =========================
// TẠO BẢNG
// =========================


const headers = [

    "Tiết",
    "Thứ 2",
    "Thứ 3",
    "Thứ 4",
    "Thứ 5",
    "Thứ 6",
    "Thứ 7",
    "Chủ nhật",
    "Thời gian"

];


const times = [

    "06:00",
    "07:00",
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00"

];




// Header

headers.forEach((text,index)=>{


    const cell =
        document.createElement("div");


    cell.className =
        "cell header";


    if(index===8){

        cell.classList.add("last-col");

    }


    cell.textContent = text;


    schedule.appendChild(cell);


});





// Body

for(let row=1; row<=15; row++){


    // Cột tiết

    let cell =
        document.createElement("div");


    cell.className =
        "cell side";


    cell.classList.add(
        row % 2 ? "gray1":"gray2"
    );


    if(row===15)
        cell.classList.add("last-row");


    cell.textContent=row;


    schedule.appendChild(cell);




    // 7 ngày

    for(let day=1; day<=7; day++){


        cell =
            document.createElement("div");


        cell.className =
            "cell";


        cell.dataset.day = day;

        cell.dataset.period = row;


        if(row===15)
            cell.classList.add("last-row");


        schedule.appendChild(cell);


    }




    // thời gian

    cell =
        document.createElement("div");


    cell.className =
        "cell side last-col";


    cell.classList.add(
        row % 2 ? "gray1":"gray2"
    );


    if(row===15)
        cell.classList.add("last-row");


    cell.textContent =
        times[row-1];


    schedule.appendChild(cell);


}







// =========================
// THÊM MÔN HỌC
// =========================


addButton.onclick = ()=>{


    createSubject({

        name:"Môn học",

        day:2,

        period:1,

        span:2,

        color:"#4CAF50"

    });


};





function createSubject(data){


    data.id = idCounter++;


    subjects.push(data);


    renderSubject(data);


}







// =========================
// HIỂN THỊ MÔN
// =========================


function renderSubject(subject){


    const card =
        document.createElement("div");


    card.className =
        "subject";


    card.dataset.id =
        subject.id;


    card.textContent =
        subject.name;


    card.style.background =
        subject.color;



    updateCardPosition(
        card,
        subject
    );



    // click chọn

    card.addEventListener(
        "click",
        e=>{


            e.stopPropagation();


            selectSubject(
                subject,
                card
            );


        }
    );



    enableDrag(card);



    subjectLayer.appendChild(card);



}






// =========================
// ĐẶT VỊ TRÍ
// =========================


function updateCardPosition(card,subject){


    card.style.left =

        PERIOD_WIDTH
        +
        (subject.day-1)
        *
        DAY_WIDTH
        +
        "px";



    card.style.top =

        HEADER_HEIGHT
        +
        (subject.period-1)
        *
        ROW_HEIGHT
        +
        "px";



    card.style.width =

        DAY_WIDTH
        +
        "px";



    card.style.height =

        subject.span
        *
        ROW_HEIGHT
        +
        "px";


}








// =========================
// KÉO THẢ
// =========================


function enableDrag(card){


    let dragging=false;


    let offsetX=0;

    let offsetY=0;



    card.addEventListener(
        "mousedown",
        e=>{


            dragging=true;


            card.classList.add(
                "dragging"
            );


            const rect =
                card.getBoundingClientRect();



            offsetX =
                e.clientX - rect.left;


            offsetY =
                e.clientY - rect.top;



            e.preventDefault();


        }
    );




    document.addEventListener(
        "mousemove",
        e=>{


            if(!dragging)
                return;



            const rect =
                scheduleContainer
                .getBoundingClientRect();



            card.style.left =

                e.clientX
                -
                rect.left
                -
                offsetX
                +
                "px";



            card.style.top =

                e.clientY
                -
                rect.top
                -
                offsetY
                +
                "px";


        }
    );





    document.addEventListener(
        "mouseup",
        ()=>{


            if(!dragging)
                return;



            dragging=false;



            card.classList.remove(
                "dragging"
            );

            snapCard(card);


        }
    );


}

function snapCard(card){


    const left =
        parseInt(card.style.left);


    const top =
        parseInt(card.style.top);



    // tính cột ngày

    let day = Math.round(

        (left - PERIOD_WIDTH)
        /
        DAY_WIDTH

    ) + 1;



    // tính tiết

    let period = Math.round(

        (top - HEADER_HEIGHT)
        /
        ROW_HEIGHT

    ) + 1;



    // giới hạn

    if(day < 1)
        day = 1;


    if(day > 7)
        day = 7;



    if(period < 1)
        period = 1;


    if(period > 15)
        period = 15;




    // tìm môn tương ứng

    const id =
        Number(card.dataset.id);



    const subject =
        subjects.find(
            s=>s.id===id
        );



    if(subject){


        subject.day = day;


        subject.period = period;


        updateCardPosition(
            card,
            subject
        );


    }

}






// =========================
// EDITOR
// =========================


function selectSubject(subject,card){


    selectedSubject = subject;


    selectedCard = card;



    emptyEditor.style.display =
        "none";


    editorContent.style.display =
        "block";



    subjectName.value =
        subject.name;



    subjectColor.value =
        subject.color;



    subjectSpan.value =
        subject.span;


}







// đổi tên

subjectName.addEventListener(
    "input",
    ()=>{


        if(!selectedSubject)
            return;



        selectedSubject.name =
            subjectName.value;



        selectedCard.textContent =
            selectedSubject.name;


    }
);






// đổi màu

subjectColor.addEventListener(
    "input",
    ()=>{


        if(!selectedSubject)
            return;



        selectedSubject.color =
            subjectColor.value;



        selectedCard.style.background =
            selectedSubject.color;


    }
);







// đổi số tiết

subjectSpan.addEventListener(
    "change",
    ()=>{


        if(!selectedSubject)
            return;



        selectedSubject.span =
            Number(subjectSpan.value);



        updateCardPosition(
            selectedCard,
            selectedSubject
        );


    }
);








// xóa

deleteButton.onclick = ()=>{


    if(!selectedCard)
        return;



    selectedCard.remove();



    subjects =
        subjects.filter(
            s=>s!==selectedSubject
        );



    selectedCard=null;


    selectedSubject=null;



    editorContent.style.display =
        "none";


    emptyEditor.style.display =
        "block";


};
