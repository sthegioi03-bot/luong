const msgs = [
    "cậu chắc không?",
    "cậu chắc chắn chứ?",
    "cậu chắc chắn thật chứ?",
    "đi mà :3 ",
    "đi đi mà :3 ",
    "nếu cậu nói không,tớ sẽ rất buồn...",
    "tớ sẽ rất rất buồn...",
    "cậu không muốn nhìn thấy tớ buồn chứ ?",
    "được rồi cậu có thể rời đi...",
    "tớ chỉ đùa thôi làm ơn,chọn có đi :3 🩷"
]

let msgIndex = 0;

function handleYesClick() {
    window.location.href = "yes_page.html";
}

function handleNoClick() {
    const yesButton = document.querySelector(".yes");
    const noButton = document.querySelector(".no");
    noButton.textContent = msgs[msgIndex];
    msgIndex = (msgIndex + 1) % msgs.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}