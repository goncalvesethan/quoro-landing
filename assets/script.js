// Questions: one answer open at a time, the first one open on arrival.
// Without JavaScript every answer stays visible.
document.querySelectorAll('[data-accordion]').forEach((list) => {
    const buttons = Array.from(list.querySelectorAll('.fq-q'));

    const open = (target) => {
        buttons.forEach((button) => {
            const expanded = button === target;
            button.setAttribute('aria-expanded', expanded ? 'true' : 'false');
            document.getElementById(button.getAttribute('aria-controls')).hidden = !expanded;
        });
    };

    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            open(button.getAttribute('aria-expanded') === 'true' ? null : button);
        });
    });

    open(buttons[0]);
});

// Modules, on a phone: the (i) button of a card shows its full status badge
// and its description.
document.querySelectorAll('[data-module-info]').forEach((list) => {
    list.classList.add('js');
    list.querySelectorAll('.md').forEach((card) => {
        const button = card.querySelector('.md-info');
        const description = document.getElementById(button.getAttribute('aria-controls'));
        const badge = card.querySelector('.md-st').cloneNode(true);
        badge.classList.add('md-badge');
        badge.setAttribute('aria-hidden', 'true');
        description.before(badge);

        button.addEventListener('click', () => {
            const open = button.getAttribute('aria-expanded') !== 'true';
            button.setAttribute('aria-expanded', open ? 'true' : 'false');
            card.classList.toggle('open', open);
        });
    });
});
