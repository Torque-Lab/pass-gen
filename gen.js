function passWordGen() {
  let res = "";
  const input = [
    ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    ..."abcdefghijklmnopqrstuvwxyz",
    ..."0123456789",
    ..."!@#$%^&*()_+[]{}|;:,.<>?~",
  ];

  const passwordLength = 36;

  for (let i = 0; i < passwordLength; i++) {
    res += input[Math.floor(Math.random() * input.length)];
  }
  return res;
}
document.getElementById("generate").addEventListener("click", () => {
  const password = passWordGen();
  document.getElementById("password").value = password;
});

document.getElementById("copy").addEventListener("click", () => {
  const passwordInput = document.getElementById("password");
  passwordInput.select();
  navigator.clipboard.writeText(passwordInput.value).then(() => {
    const msg = document.getElementById("copied-message");
    msg.style.display = "inline";
    setTimeout(() => {
      msg.style.display = "none";
    }, 1500);
  });
});
