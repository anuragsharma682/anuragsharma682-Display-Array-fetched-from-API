const btn = document.getElementById("loadBtn");
const output = document.getElementById("output");

btn.addEventListener("click", () => {
  PromiseAPI1()
    .then((res1) => {
      if (res1) return PromiseAPI2();
    })
    .then((res2) => {
      if (res2) return PromiseAPI3();
    })
    .catch((err) => console.log(err));
});

function PromiseAPI1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/posts")
        .then(res => res.json())
        .then(data => {
          displayTable(data.posts, "Posts");
          resolve(true);
        })
        .catch(err => reject(err));
    }, 1000);
  });
}

function PromiseAPI2() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/products")
        .then(res => res.json())
        .then(data => {
          displayTable(data.products, "Products");
          resolve(true);
        })
        .catch(err => reject(err));
    }, 2000);
  });
}

function PromiseAPI3() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/todos")
        .then(res => res.json())
        .then(data => {
          displayTable(data.todos, "Todos");
          resolve(true);
        })
        .catch(err => reject(err));
    }, 3000);
  });
}

function displayTable(items, title) {
  let html = `<h2>${title}</h2><table><tr>`;

  Object.keys(items[0]).forEach(key => {
    html += `<th>${key}</th>`;
  });

  html += `</tr>`;

  items.slice(0, 5).forEach(item => {
    html += `<tr>`;
    Object.values(item).forEach(val => {
      html += `<td>${val}</td>`;
    });
    html += `</tr>`;
  });

  html += `</table>`;
  output.innerHTML += html;
}
