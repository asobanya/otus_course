import { nameIsValid, fullTrim, getTotal } from '../src/app.js';

// параметризованные для nameIsValid
describe('Тестирование функции nameIsValid', () => {
    const testCases = [
        ['alex', true],      // валидное имя 
        ['a', false],        // слишком короткое
        ['Alex', false],     // есть заглавная буква
        ['alex123', false],  // есть цифры
        [123, false]         // не строка
    ];

    test.each(testCases)(
        'Для имени %p ожидается результат: %p',
        (name, expectedResult) => {
            const actualResult = nameIsValid(name);
            expect(actualResult).toBe(expectedResult);
        }
    );
});


// для fullTrim
describe('Тестирование функции fullTrim', () => {
    
    test('Должен удалять все пробелы изнутри и снаружи строки', () => {
        const text = '  hello   world  ';
        const expected = 'helloworld';

        const actual = fullTrim(text);

        document: expect(actual).toBe(expected);
    });

    test('Должен возвращать строку без изменений, если пробелов нет', () => {
        const text = 'otus';
        const expected = 'otus';
        const actual = fullTrim(text);
        expect(actual).toBe(expected);
    });

    test('Должен возвращать пустую строку, если передан пустой текст', () => {
        const text = '';
        const expected = '';
        const actual = fullTrim(text);
        expect(actual).toBe(expected);
    });
});


// для getTotal
describe('Тестирование функции getTotal', () => {

    test('Должен корректно считать сумму без скидки', () => {
        const cart = [
            { price: 10, quantity: 10 },
            { price: 5, quantity: 2 }
        ];
        const expectedTotal = 110; //(10*10)+(5*2)=100+10
        const actualTotal = getTotal(cart);
        expect(actualTotal).toBe(expectedTotal);
    });

    test('Должен корректно применять скидку 10%', () => {
        const cart = [{ price: 100, quantity: 2 }];
        const discount = 10;
        const expectedTotal = 180; //200-10%=180
        const actualTotal = getTotal(cart, discount);
        expect(actualTotal).toBe(expectedTotal);
    });

    test('Должен выбрасывать ошибку, если скидка не является числом', () => {
        const cart = [{ price: 10, quantity: 1 }];
        const wrongDiscount = '10'; 
        expect(() => {
            getTotal(cart, wrongDiscount);
        }).toThrow('Скидка должна быть числом');
    });

    test('Должен выбрасывать ошибку, если скидка меньше 0 или больше 99', () => {
        const cart = [{ price: 10, quantity: 1 }];
        const invalidDiscount = 100;
        expect(() => {
            getTotal(cart, invalidDiscount);
        }).toThrow('Процент скидки должен быть от 0 до 99');
    });
});