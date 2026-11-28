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
