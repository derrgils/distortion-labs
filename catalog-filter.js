const field = document.querySelector('#product-search');
if (field) field.addEventListener('input', () => {
    const query = field.value.trim().toLocaleLowerCase('ru');
    let shown = 0;
    for (const card of document.querySelectorAll('.home-product-card')) {
        card.hidden = !card.textContent.toLocaleLowerCase('ru').includes(query);
        if (!card.hidden) shown++;
    }
    document.querySelector('#product-search-status').textContent = 'Найдено: ' + shown;
});
