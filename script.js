// اتصال به MetaMask و قرارداد
const contractAddress = "YOUR_CONTRACT_ADDRESS_HERE";
const contractABI = YOUR_ABI_HERE;

let web3;
let contract;
let accounts = [];

window.onload = async () => {
  if (window.ethereum) {
    web3 = new Web3(window.ethereum);
    accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    contract = new web3.eth.Contract(contractABI, contractAddress);
    setupGame();
  } else {
    alert("لطفاً MetaMask نصب کنید.");
  }
};

function setupGame() {
  document.querySelectorAll('.cell').forEach(cell => {
    cell.addEventListener('click', async () => {
      const index = cell.dataset.index;
      await contract.methods.playMove(index).send({ from: accounts[0] });
      cell.textContent = "X"; // فقط برای تست، باید با بلاک‌چین همگام‌سازی بشه
    });
  });

  document.getElementById("startBtn").onclick = async () => {
    await contract.methods.startGame().send({ from: accounts[0], value: web3.utils.toWei("1", "ether") });
    alert("بازی شروع شد!");
  };

  document.getElementById("joinBtn").onclick = async () => {
    const gameId = document.getElementById("gameIdInput").value;
    await contract.methods.joinGame(gameId).send({ from: accounts[0], value: web3.utils.toWei("1", "ether") });
    alert("به بازی پیوستید!");
  };

  document.getElementById("declareBtn").onclick = async () => {
    await contract.methods.declareWinner().send({ from: accounts[0] });
    alert("برنده اعلام شد!");
  };
}