const listOfCard = document.getElementById("list-of-card")
const moveText = document.getElementById("move")
const bestScoreText = document.getElementById("bestScoreText")
const winPopUp = document.querySelector(".winPopUp")
const newRecord = document.getElementById("newRecord")
const endGameScore = document.getElementById("endGameScore")
const endGameBestScore = document.getElementById("endGameBestScore")

let bestScore = 0
let move = 0
let currentCard = null
let canclick = true
const cards = ["😁", "🎂", "👾", "🥳", "😎", "😍", "😴", "👻"]
const dexOfCard = []
const findCanUseCard = () => {
    return cards.filter((card, index) => {
        return dexOfCard.filter(dexIndex => dexIndex.content == card).length < 2
    })
}
const createDex = () => {
    dexOfCard.splice(0, dexOfCard.length)
    while (dexOfCard.length < 16) {
        const canUseCards = findCanUseCard()
        const randomNum = Math.floor(Math.random() * canUseCards.length)
        dexOfCard.push({ content: canUseCards[randomNum], hasOpen: false })
    }
}
const hasWin = () => {
    const openedCard = dexOfCard.filter(card => card.hasOpen)
    console.log(openedCard)
    if (openedCard.length != 16) {
        return
    }
    if (move < bestScore || !bestScore) {
        localStorage.setItem("BestScore", move)
        newRecord.hidden = false
        bestScore = move
    }
    else {
        newRecord.hidden = true
    }
    endGameScore.textContent = `SCORE : ${move} MOVE`
    endGameBestScore.textContent = `BEST SCORE : ${bestScore} MOVE`
    winPopUp.hidden = false
    bestScoreText.hidden = true
}
const darwCard = () => {
    dexOfCard.forEach((card, index) => {
        const newEl = document.createElement("li")
        // newEl.textContent = card.content
        newEl.setAttribute("id", `${index}`)
        newEl.setAttribute("class", "card")
        newEl.innerHTML = `<div class="card-inner">
                        <div class="card-front"></div>
                        <div class="card-back">${card.content}</div>
                    </div>`

        listOfCard.appendChild(newEl)
    })
}

listOfCard.addEventListener("click", (event) => {

    const clickCard = event.target.closest(".card")
    if (!clickCard || canclick === false) {
        return
    }
    const innerCurrentCard = currentCard?.querySelector(".card-back")
    const cardContent = clickCard.querySelector(".card-back")
    if (clickCard === currentCard) {
        return
    }
    dexOfCard[Number(clickCard.id)].hasOpen = true
    clickCard.classList.add("flipped")
    canclick = false
    if (currentCard == null) {
        currentCard = clickCard
        console.log(typeof currentCard.id)
        canclick = true
        return
    }
    if (innerCurrentCard.textContent == cardContent.textContent) {
        moveText.textContent = `Move : ${++move}`
        setTimeout(() => {
            clickCard.classList.add("hidden-card")
            currentCard.classList.add("hidden-card")
            currentCard = null
            canclick = true
            hasWin()
        }, 1000)
    }
    if (innerCurrentCard.textContent != cardContent.textContent) {
        moveText.textContent = `Move : ${++move}`
        setTimeout(() => {
            const currCard = document.getElementById(currentCard.id)
            dexOfCard[Number(clickCard.id)].hasOpen = false
            dexOfCard[Number(currentCard.id)].hasOpen = false
            clickCard.classList.remove("flipped")
            currCard.classList.remove("flipped")
            currentCard = null
            canclick = true
        }, 1000)
    }
}
)
const loadNewGame = () => {
    listOfCard.replaceChildren()
    bestScore = localStorage.getItem("BestScore")
    createDex()
    darwCard()
    bestScoreText.textContent = `Best : ${bestScore} Move`
    move = 0
    moveText.textContent = "Move : 0"
    winPopUp.hidden = true
    bestScoreText.hidden = false
}
window.addEventListener("DOMContentLoaded", () => {
    loadNewGame()
})
