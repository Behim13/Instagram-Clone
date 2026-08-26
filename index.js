const posts = [
  {
    name: "Vincent van Gogh",
    username: "vincey1853",
    location: "Zundert, Netherlands",
    avatar: "images/avatar-vangogh.jpg",
    post: "images/post-vangogh.jpg",
    comment: "just took a few mushrooms lol",
    likes: 21,
  },
  {
    name: "Gustave Courbet",
    username: "gus1819",
    location: "Ornans, France",
    avatar: "images/avatar-courbet.jpg",
    post: "images/post-courbet.jpg",
    comment: "i'm feelin a bit stressed tbh",
    likes: 4,
  },
  {
    name: "Joseph Ducreux",
    username: "jd1735",
    location: "Paris, France",
    avatar: "images/avatar-ducreux.jpg",
    post: "images/post-ducreux.jpg",
    comment:
      "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
    likes: 152,
  },
];

const postEl = document.getElementById("post-el");

function renderPosts() {
  postEl.innerHTML = ``;
  for (let i = 0; i < posts.length; i++) {
    postEl.innerHTML += `
  <div class="info-section">
            <img
              src="${posts[i].avatar}"
              class="profile-img"
            />
            <div class="info-section-text">
              <h1>${posts[i].name}</h1>
              <p>${posts[i].location}</p>
            </div>
          </div>
          <img
            class="post-img"
            src="${posts[i].post}"
            id="post${i}"
          />
          <div class="react-section">
            <img id="like-icon${i}" class="icon" src="images/icon-heart.png" alt="Like icon"/>
            <img
              class="icon"
              src="images/icon-comment.png"
              alt="Comment icon"
            />
            <img class="icon" src="images/icon-dm.png" alt="Share icon" />
            <h1 id="like${i}">${posts[i].likes} likes</h1>
            <h1 class="comment">
              vincey1853 <span>${posts[i].comment}</span>
            </h1>
          </div>
`;
  }
}

renderPosts();

const likeIcon0 = document.getElementById("like-icon0");
const likeIcon1 = document.getElementById("like-icon1");
const likeIcon2 = document.getElementById("like-icon2");

const post0 = document.getElementById("post0");
const post1 = document.getElementById("post1");
const post2 = document.getElementById("post2");

post0.addEventListener("dblclick", () => {
  like(0);
});

post1.addEventListener("dblclick", () => {
  like(1);
});

post2.addEventListener("dblclick", () => {
  like(2);
});

likeIcon0.addEventListener("click", () => {
  like(0);
});

likeIcon1.addEventListener("click", () => {
  like(1);
});

likeIcon2.addEventListener("click", () => {
  like(2);
});

function like(index) {
  posts[index].likes++;
  renderLikes(index);
  if (index === 0) {
    likeIcon0.setAttribute("src", "images/red-heart.png");
  } else if (index === 1) {
    likeIcon1.setAttribute("src", "images/red-heart.png");
  } else {
    likeIcon2.setAttribute("src", "images/red-heart.png");
  }
}

function renderLikes(index) {
  document.getElementById(`like${index}`).textContent =
    `${posts[index].likes} likes`;
}
