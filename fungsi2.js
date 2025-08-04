function navMobile(){
    var x = document.getElementById("myNav");
    if(x.className ==="top-nav"){
        x.className = "respon";

    }else{
        x.className="top-nav";
    }

}


const togglbtn = document.getElementById('darknlight');

togglbtn.addEventListener("click", ()=>{
    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
togglbtn.textContent="🌙 Dark Mode ";
    }else{
        togglbtn.textContent="☀️ Light Mode";
    }
})


// export const listProyek = [
//   {
//     id: 1,
//     gambar: Proyek1,
//     nama: "Portofolio pertama",
//     desk: "Portofolio responsif dengan framework dan library",
//     tools: ["HTML", "CSS", "Javascript", "AOS","React js","Tailwind CSS"],
//     dad: "200", 
//     link: "" ,
//   },
//   {
//     id: 2,
//     gambar: Proyek2,
//     nama: "Calculator simple",
//     desk: "Hanya calculator biasa di website",
//     tools: ["HTML", "CSS", "Javascript"],
//     dad: "300",
//     link: "https://calculator-simple-al.vercel.app/",
//   },
//   {
//     id: 3,
//     gambar: Proyek3,
//     nama: "Portofolio pertama",
//     desk: "Website Portofolio pertama saya",
//     tools: ["HTML", "CSS", "Javascript"],
//     dad: "400",
//     link: "https://portofolio-mini-8fgy.vercel.app/",
//   },
//   {
//     id: 4,
//     gambar: Proyek4,
//     nama: "Color picker",
//     desk: "Website Color picker simple dengan rgb dan hex",
//     tools: ["HTML", "CSS", "Javascript"],
//     dad: "500",
//     link: "https://color-picker-three-delta.vercel.app/",
//   },]