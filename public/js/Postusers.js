document.getElementById('postUserForm').addEventListener('submit', async function (event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    
    const pokeDict = {
      a: "Pikachu", b: "Bulbasaur", c: "Charmander", d: "Squirtle", e: "Eevee",
      f: "Jigglypuff", g: "Meowth", h: "Psyduck", i: "Snorlax", j: "Gengar",
      k: "Onix", l: "Rowlet", m: "Litten", n: "Popplio", o: "Mudkip",
      p: "Torchic", q: "Treecko", r: "Totodile", s: "Cyndaquil", t: "Chikorita",
      u: "Abra", v: "Dratini", w: "Mew", x: "Mewtwo", y: "Lucario",
      z: "Greninja","1":"uehni", "2":"ksld", "3":"odwodk", "4":"pqoqe", "5":"qwwde", "6":"zxxc", "7":"ñals", "8":"fhg", "9":"tryuyr",
    };
    
    function encodePassword(pass) {
        let result = "";
        const chars = Array.from(pass);

        for (let i = 0; i < chars.length; i++) {
            let ch = chars[i];
            result += pokeDict[ch] !== undefined ? pokeDict[ch] : ch;
        }

        return result;
    }

    let userPass = formData.get('password');
    let securePass = encodePassword(userPass);
    console.log(securePass);

    const data = {
        name: formData.get('name'),
        password: securePass
    };

    try {
        const response = await fetch('/sql/post-user', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const message = await response.text();
        document.getElementById('postNoSqlResult').innerText = message;

    } catch (error) {
        console.error('Error:', error);
        document.getElementById('postNoSqlResult').innerText = 'Error sending the form.';
    }
});









