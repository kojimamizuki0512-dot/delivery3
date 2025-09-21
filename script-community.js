document.getElementById('post-btn').addEventListener('click', () => {
    const postInput = document.getElementById('post-input');
    const postText = postInput.value.trim();
    if (postText) {
        const postsList = document.getElementById('posts-list');
        const newPost = document.createElement('div');
        newPost.className = 'post-item';
        newPost.innerHTML = `
            <p class="post-text">「${postText}」</p>
            <p class="post-meta">投稿者: 新人配達員 (2025/09/21)</p>
        `;
        postsList.prepend(newPost); // 新しい投稿を一番上に追加
        postInput.value = ''; // 入力欄をクリア
    }
});