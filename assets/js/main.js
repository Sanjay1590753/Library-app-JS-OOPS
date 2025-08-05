const formEl = document.querySelector('form');

const lib = new Library()

formEl.addEventListener("submit", (e) => {
    e.preventDefault()
    const bookTitle = document.getElementById('bookTitle').value.trim()
    const bookAuthor = document.getElementById('bookAuthor').value.trim()

    if(bookTitle && bookAuthor) {
      const addedBook =   new Book(bookTitle,bookAuthor )

      //Add book to Library Class
      lib.addBook(addedBook)

    renderLibrary()
      //remove the entered book information
      document.getElementById('bookTitle').value = ''
      document.getElementById('bookAuthor').value = ''
    }

    function readBook(index) {

    }
    function markBookAsRead(index) {
        lib.getBooks()[index].markAsRead()
        renderLibrary()

    }
})

function renderLibrary() {
    const renderLibEl =document.querySelector('#renderedLibrary')
    const bookCountEl = document.querySelector('#bookCount')

    bookCountEl.textContent = lib.bookCount()


    // Resetting previous value
    renderLibEl.innerHTML = ''

    lib.getBooks().forEach((book, index) => {renderLibEl.innerHTML += `
    <li class="p-3 bg-orange-100 rounded flex justify-between">
            <div class ="${book.isRead() ? 'line-through' :''}">
                 ${book.title} by ${book.author}
            </div>

            <div>
                <button class="px-2 py-1 bg-green-600 text-sm rounded text-white " onclick = "markBookAsRead(${index})">Mark as Read</button>
                <button class="px-2 py-1 bg-red-600 text-sm rounded text-white">Remove</button>
            </div>
        
        </li> `
}
)
}