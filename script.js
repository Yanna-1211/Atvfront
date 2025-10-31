const input = document.querySelector('.task-input');
const imageInput = document.querySelector('.image-input'); // novo input para PNG
const button = document.querySelector('.add-btn');
const list = document.querySelector('.task-list');
button.addEventListener('click', function() {
  const taskText = input.value.trim();
  const file = imageInput.files[0];
  input.classList.remove('error', 'success');
  if (taskText.length < 5) {
    input.classList.add('error');
    alert("tenho certeza que sua tarefa e mais do que isso!! Escreva mais >:<");
    return;
  }
  input.classList.add('success');
  const li = document.createElement('li');
  const upBtn = document.createElement('button');
  upBtn.textContent = 'ᐱ';
  upBtn.classList.add('move-btn');
  const downBtn = document.createElement('button');
  downBtn.textContent = 'ᐯ';
  downBtn.classList.add('move-btn');
  const textSpan = document.createElement('span');
  textSpan.textContent = taskText;
  textSpan.classList.add('task-text');
  const contentDiv = document.createElement('div');
  contentDiv.classList.add('task-content');
  if (file && file.type === 'image/png') {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = document.createElement('img');
      img.src = e.target.result;
      img.alt = 'Tarefa Imagem';
      img.classList.add('task-img');
      contentDiv.appendChild(img);
      contentDiv.appendChild(textSpan);
      li.insertBefore(contentDiv, li.firstChild);
    };
    reader.readAsDataURL(file);
  } else {
    contentDiv.appendChild(textSpan);
    li.appendChild(contentDiv);
  }
  const editBtn = document.createElement('button');
  editBtn.textContent = 'Editar';
  editBtn.classList.add('edit-btn');
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Excluir';
  deleteBtn.classList.add('delete-btn');
  li.appendChild(upBtn);
  li.appendChild(downBtn);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);
  list.appendChild(li);
  input.value = "";
  imageInput.value = "";
  setTimeout(() => input.classList.remove('success'), 1000);
  deleteBtn.addEventListener('click', () => li.remove());
  editBtn.addEventListener('click', () => {
    if (editBtn.textContent === 'Editar') {
      const currentText = textSpan.textContent;
      const inputEdit = document.createElement('input');
      inputEdit.type = 'text';
      inputEdit.value = currentText;
      inputEdit.classList.add('edit-input');
      contentDiv.replaceChild(inputEdit, textSpan);
      const saveBtn = document.createElement('button');
      saveBtn.textContent = 'Salvar';
      saveBtn.classList.add('edit-btn');
      const cancelBtn = document.createElement('button');
      cancelBtn.textContent = 'Cancelar';
      cancelBtn.classList.add('delete-btn');
      editBtn.replaceWith(saveBtn);
      deleteBtn.replaceWith(cancelBtn);
      saveBtn.addEventListener('click', () => {
        const newText = inputEdit.value.trim();
        if (newText.length < 5) {
          alert("tenho certeza que sua tarefa e mais do que isso!! Escreva mais >:<");
          return;
        }
        textSpan.textContent = newText;
        contentDiv.replaceChild(textSpan, inputEdit);
        saveBtn.replaceWith(editBtn);
        cancelBtn.replaceWith(deleteBtn);
      });

      cancelBtn.addEventListener('click', () => {
        contentDiv.replaceChild(textSpan, inputEdit);
        saveBtn.replaceWith(editBtn);
        cancelBtn.replaceWith(deleteBtn);
      });
    }
  });
  upBtn.addEventListener('click', () => {
    const previous = li.previousElementSibling;
    if (previous) list.insertBefore(li, previous);
  });
  downBtn.addEventListener('click', () => {
    const next = li.nextElementSibling;
    if (next) list.insertBefore(next, li);
  });
});