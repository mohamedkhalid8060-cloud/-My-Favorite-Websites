var webName = document.getElementById("webName");
var webLink = document.getElementById("webLink");
var sites = document.getElementById("sites");
var webs = [];

if (localStorage.getItem("webdetails")) {
  webs = JSON.parse(localStorage.getItem("webdetails"));
  showsites();
}

// ================================================================
function saveWeb() {
  if (webName.value.trim() === "" || webLink.value.trim() === "") {
    alert("Please fill in both fields!");
    return;
  }

  var web = {
    w_name: webName.value,
    w_link: webLink.value
  };

  webs.push(web);
  localStorage.setItem("webdetails", JSON.stringify(webs));
  showsites();

  webName.value = "";
  webLink.value = "";
}

// ================================================================
function showsites() {
  var cartona = `
  <tr>
    <th>Index</th>
    <th>Website Name</th>
    <th>Visit</th>
    <th>Delete</th>
  </tr>`;

  for (var i = 0; i < webs.length; i++) {
    cartona += `
    <tr>
      <td>${i + 1}</td>
      <td>${webs[i].w_name}</td>
      <td><a href="https://${webs[i].w_link}" target="_blank">Visit</a></td>
      <td><button onclick="deleteSite(${i})">Delete</button></td>
    </tr>`;
  }

  sites.innerHTML = cartona;
}

// ================================================================
function deleteSite(num) {
  webs.splice(num, 1);
  localStorage.setItem("webdetails", JSON.stringify(webs));
  showsites();
}
