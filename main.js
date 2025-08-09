document.addEventListener("DOMContentLoaded", () => {
  let img = document.querySelector("#cat-img");
  let title = document.querySelector("#title");
  let btn = document.querySelector("#btn");

  const images = ["1.jpg","2.jpg","3.jpg","5.jpg","6.jpg","7.jpg","8.jpg","9.jpg"];

  function randomPic(){
      let index = Math.floor(Math.random() * images.length);
      return images[index];
  }

  btn.addEventListener("click", async() => {
      img.src = "images/" + randomPic();


      try{
        let response =  await fetch("https://catfact.ninja/fact")
        if(!response.ok){
            throw new Error("response isn't ok")
        }

        const data = await response.json();
        console.log(data.fact)
        title.textContent = data.fact
      }
      
      catch(error){
        console.log(error)
      }
  });
});
