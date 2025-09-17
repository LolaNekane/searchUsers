window.addEventListener('load', () => {
    let input = document.querySelector('.search__input');
    let btn = document.querySelector('.search__btn');
    let container = document.querySelector('.main__users');

    const USERS_URL = "https://reqres.in/api/users";

    let getUsers = () => {
        
       fetch('https://reqres.in/api/users', {
            headers: {
                'x-api-key': 'reqres-free-v1'
            }
            })
            .then(response =>  response.json())
            .then(response => {

                let users = response.data;

                users.forEach(user => {
                    container.innerHTML += `
                    <article class="users__user">
                        <div class="user__container-img">
                            <img src="${user.avatar}" alt="Imagen del usuario" class="user__img"/>
                        </div>
                        <div class="user__info">
                            <p class="info__name">${user.first_name}</p>
                            <p class="info__email">${user.email}</p>
                        </div>
                    </article>`;
                });
            })
            .catch(error => console.log(error));
    }

    
    
    let searchUsers = (search) => {
        let users = document.querySelectorAll('.users__user');

        users.forEach(user => {
            // Con el innerText sacas la info de todos los users
            let userInfo = user.innerText.toLowerCase();

            if(userInfo.includes(search.toLowerCase())  || search.trim() == "") {
                user.classList.remove('hidden');
            } else {
                user.classList.add('hidden');
            }

            console.log(userInfo)
        }); 

    }
    // Listar usuarios
    getUsers();

    // Buscar usuarios
    input.addEventListener('input', () => {
        searchUsers(input.value);
    });

    btn.addEventListener('click', (e) => {
        e.preventDefault();
        searchUsers(input.value);
    });
})



