input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 10; index++) {
        アナログ値 += 1
        pins.analogWritePin(AnalogPin.P0, アナログ値)
        basic.showNumber(アナログ値)
    }
})
let アナログ値 = 0
pins.analogWritePin(AnalogPin.P0, 0)
アナログ値 = 0
