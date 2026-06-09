function kolobok(character) {
  switch (character) {
    case 'дедушка':
      return 'Я от дедушки ушёл';
    case 'заяц':
      return 'Я от зайца ушёл';
    case 'лиса':
      return 'Меня съели';
    default:
      return 'Я такого персонажа не знаю!';
  }
}

function newYear(character) {
  if (character === 'Дед Мороз' || character === 'Снегурочка') {
    return `${character}! ${character}! ${character}!`;
  } else {
    return 'Кого мы зовем?';
  }
}

export { kolobok, newYear };
