fetch("https://jsonplaceholder.typicode.com/todos/1")
.then(Response => Response.json())
.then(data => {
    console.log("users:",data);
})
.catch(error => {
    console.error("Error fetching users:",error);
});


