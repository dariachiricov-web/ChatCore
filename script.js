function addPost() {
    const input = document.getElementById('postInput');
    if (input.value) {
        const post = document.createElement('div');
        post.className = 'post';
        post.innerText = input.value;
        document.getElementById('postsList').prepend(post);
        input.value = '';
    }
}

function sendMsg() {
    const input = document.getElementById('msgInput');
    if (input.value) {
        const msg = document.createElement('div');
        msg.className = 'message';
        msg.innerText = "Вы: " + input.value;
        document.getElementById('messages').appendChild(msg);
        input.value = '';
    }
}