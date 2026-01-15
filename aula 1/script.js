const itens= 
[
    "Primeiro",
    "Segundo",
    "Terceiro",
    "Quarto",
    "Quinto",
    "Sexto",
    "Sétimo",
    "Oitavo",
    "Nono",
    "Décimo"
];
const lista = document.querySelector("#lista")

itens.forEach((item, index) => 
{
    const li = document.createElement("li");
    li.textContent = item;
    if (index % 2 === 0)
    {
        li.classList.add("par");
    } else 
    {
        li.classList.add("impar");
    }
    lista.appendChild(li);
});