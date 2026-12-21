// click feature button:

const boxOne = document.getElementById('secretBoxOne');
boxOne.hidden = true;

const cFButton = document.getElementById('clickFeature');
cFButton.addEventListener('click', () => {
  boxOne.hidden = false;
});


