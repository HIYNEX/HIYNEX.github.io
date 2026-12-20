const card_info = document.querySelectorAll(".info_card");
const wrap_card = document.querySelectorAll(".wrap_card");

const search = document.querySelector(".search");

search.addEventListener("input", ()=>{
    let clear_search = search.value.toLowerCase().replaceAll(" ", "");
  
    wrap_card.forEach(card =>{
        const title = card
        let clear_title = title.textContent.toLowerCase().replaceAll(" ", "");
        if(clear_title.includes(clear_search)){
            card.classList.remove("deleted");
        }
        else{
            card.classList.add("deleted");
        }

    })
        
})

wrap_card.forEach(card => {
    card.addEventListener("mouseenter", ()=>{
        let card_prof = card.dataset.prof;
        card_info.forEach(info => {
            isMatch = info.dataset.prof === card_prof;
            info.classList.toggle("hidden", isMatch);

            if (isMatch) {
                info.style.maxHeight = info.scrollHeight + "px";
            } else {
                info.style.maxHeight = "0px";
            }
        });
    });
    card.addEventListener("mouseleave", ()=>{
        card_info.forEach(info =>{
            info.classList.remove("hidden");
            info.style.maxHeight = "0px";
        })
    })
});
console.log(wrap_card)
