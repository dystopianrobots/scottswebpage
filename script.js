// click feature button:

const clickFeatureButton = document.getElementById('clickFeature');

let boxOne = document.getElementById('secretBoxOne');

clickFeatureButton.addEventListener('click', () => {
  alert("You clicked the button!");
  clickFeatureButton.style.color = "green";
  boxOne.hidden = false;
};
