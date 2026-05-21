const myLibrary = [
    new Book("Hobbit, or go there and come back", "John R.R Tolkien", "Fantasy book about hobbits, elf, dwarfs and other magical creatures.", "18.86$", "140", true, "Fantasy"),
    new Book("The Lord of the Rings", "John R.R Tolkien", "Fantasy book about hobbits, elf, dwarfs and other magical creatures.", "25.86$", "500", true, "Fantasy"),
    new Book("Three man in a boat", "Jerome Salinger", "Fancy book about a boat trip.", "15.99$", "200", false, "Fiction")
];


function Book(title, author, description, price, pages, isPublished, genre) {
    this.title = title;
    this.author = author;
    this.description = description;
    this.price = price;
    this.isPublished = isPublished;
    this.genre = genre;
    this.id = crypto.randomUUID();
    this.pages = pages;
    this.isRead = false;
}

Book.prototype.toggleIsRead = function () {
    this.isRead = !this.isRead;
}

function addBookToLibrary({title, author, description, price, pages, isPublished, genre}) {
    const book = new Book(title, author, description, price, pages, isPublished, genre);
    myLibrary.push(book);
    renderBooks(myLibrary);
}

function createDomElement(element = 'div', classes = [], attributes = {}) {
    const el = document.createElement(element);
    el.className = classes.join(" ");
    Object.entries(attributes).forEach(([key, value]) => {
        el.setAttribute(key, String(value));
    })
    return el;
}

const getBookMap = (id) => {
    return {
        element: {
            element: 'div', classes: [
                "library__book",
                "book"
            ], attributes: {id}
        }, container: {
            element: 'div', classes: ["book__container"]
        }, header: {
            element: 'div', classes: ["book__header"],
        }, title: {
            element: 'h3', classes: ["book__title"],
        }, content: {
            element: 'div', classes: ["book__content"]
        }, description: {
            element: 'p', classes: ["book__description"],
        }, author: {
            element: 'span', classes: ["book__author"]
        }, price: {
            element: 'span', classes: ["book__price"]
        }, bookMeta: {
            element: 'div', classes: ["book__meta"]
        }, details: {
            element: 'details', classes: ["book__details"]
        }, summary: {
            element: 'summary', classes: ["book__summary"]
        }, detailsContent: {
            element: 'div', classes: ["book__details-content"]
        }, isPublishedElem: {
            element: 'span', classes: ["book__is-published"]
        }, genreElem: {
            element: 'span', classes: ["book__genre"]
        }, pagesElem: {
            element: 'span', classes: ["book__pages"]
        }, actionsWrapper: {
            element: 'div', classes: ["book__actions"]
        }, removeButton: {
            element: 'button', classes: ["book__remove-button"], attributes: {"data-id": id, type: "button"}
        }, markButton: {
            element: 'input', classes: ["book__mark-button"], attributes: {"data-id": id, type: "checkbox"}
        }
    }
}

function renderBook(book) {
    if (Object.keys(book).length === 0) return null;
    const {title, author, description, price, isPublished, genre, id, pages} = book;

    const [
        bookElement,
        bookContainer,
        bookHeader,
        bookTitle,
        bookContent,
        bookDescription,
        bookAuthor,
        bookPrice,
        bookMeta,
        details,
        summary,
        detailsContent,
        isPublishedElem,
        genreElem,
        pagesElem,
        actionsWrapper,
        removeButton,
        markButton,
    ] = Object.values(getBookMap(id)).map((value) => {
        const {classes: classNames, element, attributes: attr} = value;
        const attributes = attr || {};
        const classes = classNames ?? [];
        return createDomElement(element, classes, attributes);
    })

    bookTitle.innerText = title;
    bookDescription.innerText = description;
    bookAuthor.innerText = author;
    bookPrice.innerText = price;
    isPublishedElem.innerText = isPublished ? "Published Book" : "Unpublished Book";
    genreElem.innerText = genre;
    pagesElem.innerText = pages;
    removeButton.innerHTML = `<svg width="64px" height="64px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"  fill="#000000" stroke="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <title>delete_2_line</title> <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"> <g id="System" transform="translate(-576.000000, -192.000000)" fill-rule="nonzero"> <g id="delete_2_line" transform="translate(576.000000, 192.000000)"> <path d="M24,0 L24,24 L0,24 L0,0 L24,0 Z M12.5934901,23.257841 L12.5819402,23.2595131 L12.5108777,23.2950439 L12.4918791,23.2987469 L12.4918791,23.2987469 L12.4767152,23.2950439 L12.4056548,23.2595131 C12.3958229,23.2563662 12.3870493,23.2590235 12.3821421,23.2649074 L12.3780323,23.275831 L12.360941,23.7031097 L12.3658947,23.7234994 L12.3769048,23.7357139 L12.4804777,23.8096931 L12.4953491,23.8136134 L12.4953491,23.8136134 L12.5071152,23.8096931 L12.6106902,23.7357139 L12.6232938,23.7196733 L12.6232938,23.7196733 L12.6266527,23.7031097 L12.609561,23.275831 C12.6075724,23.2657013 12.6010112,23.2592993 12.5934901,23.257841 L12.5934901,23.257841 Z M12.8583906,23.1452862 L12.8445485,23.1473072 L12.6598443,23.2396597 L12.6498822,23.2499052 L12.6498822,23.2499052 L12.6471943,23.2611114 L12.6650943,23.6906389 L12.6699349,23.7034178 L12.6699349,23.7034178 L12.678386,23.7104931 L12.8793402,23.8032389 C12.8914285,23.8068999 12.9022333,23.8029875 12.9078286,23.7952264 L12.9118235,23.7811639 L12.8776777,23.1665331 C12.8752882,23.1545897 12.8674102,23.1470016 12.8583906,23.1452862 L12.8583906,23.1452862 Z M12.1430473,23.1473072 C12.1332178,23.1423925 12.1221763,23.1452606 12.1156365,23.1525954 L12.1099173,23.1665331 L12.0757714,23.7811639 C12.0751323,23.7926639 12.0828099,23.8018602 12.0926481,23.8045676 L12.108256,23.8032389 L12.3092106,23.7104931 L12.3186497,23.7024347 L12.3186497,23.7024347 L12.3225043,23.6906389 L12.340401,23.2611114 L12.337245,23.2485176 L12.337245,23.2485176 L12.3277531,23.2396597 L12.1430473,23.1473072 Z" id="MingCute" fill-rule="nonzero"> </path> <path d="M14.2792,2 C15.1401,2 15.9044,2.55086 16.1766,3.36754 L16.7208,5 L20,5 C20.5523,5 21,5.44772 21,6 C21,6.55227 20.5523,6.99998 20,7 L19.9975,7.07125 L19.9975,7.07125 L19.1301,19.2137 C19.018,20.7837 17.7117,22 16.1378,22 L7.86224,22 C6.28832,22 4.982,20.7837 4.86986,19.2137 L4.00254,7.07125 C4.00083,7.04735 3.99998,7.02359 3.99996,7 C3.44769,6.99998 3,6.55227 3,6 C3,5.44772 3.44772,5 4,5 L7.27924,5 L7.82339,3.36754 C8.09562,2.55086 8.8599,2 9.72076,2 L14.2792,2 Z M17.9975,7 L6.00255,7 L6.86478,19.0712 C6.90216,19.5946 7.3376,20 7.86224,20 L16.1378,20 C16.6624,20 17.0978,19.5946 17.1352,19.0712 L17.9975,7 Z M10,10 C10.51285,10 10.9355092,10.386027 10.9932725,10.8833761 L11,11 L11,16 C11,16.5523 10.5523,17 10,17 C9.48715929,17 9.06449214,16.613973 9.00672766,16.1166239 L9,16 L9,11 C9,10.4477 9.44771,10 10,10 Z M14,10 C14.5523,10 15,10.4477 15,11 L15,16 C15,16.5523 14.5523,17 14,17 C13.4477,17 13,16.5523 13,16 L13,11 C13,10.4477 13.4477,10 14,10 Z M14.2792,4 L9.72076,4 L9.38743,5 L14.6126,5 L14.2792,4 Z" id="形状" fill="#000000"> </path> </g> </g> </g> </g></svg>`;
    if (book.isRead) {
        markButton.setAttribute("checked", "");
    }

    bookMeta.appendChild(bookAuthor);
    bookMeta.appendChild(bookPrice);

    bookContent.appendChild(bookDescription);
    bookContent.appendChild(bookMeta);

    detailsContent.appendChild(isPublishedElem)
    detailsContent.appendChild(genreElem);
    detailsContent.appendChild(pagesElem);
    details.appendChild(summary);
    details.appendChild(detailsContent);

    actionsWrapper.appendChild(removeButton);
    actionsWrapper.appendChild(markButton);
    bookHeader.appendChild(bookTitle);
    bookHeader.appendChild(actionsWrapper);

    bookContainer.appendChild(bookHeader);
    bookContainer.appendChild(bookContent);
    bookContainer.appendChild(details);

    bookElement.appendChild(bookContainer);

    markButton.addEventListener("click", () => {
        book.toggleIsRead()
        if (book.isRead) {
            markButton.setAttribute("checked", "");
        } else {
            markButton.removeAttribute("checked");
        }
    })

    removeButton.addEventListener("click", (e) => {
        const bookId = e.currentTarget.dataset.id;
        if (!bookId) return;
        const index = myLibrary.findIndex(el => el.id === bookId);
        if (index > -1) {
            myLibrary.splice(index, 1);
            renderBooks(myLibrary);
        }
    })

    return bookElement;
}

function setAddBookModalEventListeners() {
    const openModalButton = document.getElementById("add-book");
    const dialog = document.getElementById("add-book-modal");
    const closeButton = document.getElementById("close-modal");
    const form = document.getElementById("add-book-form");

    if (openModalButton && dialog) {
        openModalButton.addEventListener("click", () => {
            dialog.showModal();
        });
    }
    if (closeButton && dialog) {
        closeButton.addEventListener("click", () => {
            dialog.close();
        })
    }

    if (dialog) {
        dialog.addEventListener("click", (e) => {
            if (e.currentTarget === e.target) {
                dialog.close();
            }
        })
    }

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const data = {}

            const formData = new FormData(e.target);
            for (const dataKey of formData.entries()) {
                const [key, value] = dataKey;
                data[key] = value.trim();
            }

            if (!("isPublished" in data)) {
                data.isPublished = false;
            }

            if (dialog) {
                dialog.close();
            }

            addBookToLibrary(data);
            form.reset();
        })
    }
}

function renderBooks(booksArray) {
    if (booksArray.length === 0) return;

    const booksContainer = document.getElementById('books');
    if (!booksContainer) return;

    booksContainer.innerHTML = '';
    booksArray.forEach(book => {
        const bookElement = renderBook(book);
        if (bookElement) {
            booksContainer.append(bookElement)
        }
    })
}

setAddBookModalEventListeners();
renderBooks(myLibrary);

