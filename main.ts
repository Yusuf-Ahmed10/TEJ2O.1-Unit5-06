/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Yusuf Ahmed
 * Created on: Mar 2026
 * This program finds the distance using a sonar.
*/

let distanceToObject:number = 0

// setup
basic.showIcon(IconNames.Happy)

// find disance to sonar
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    distanceToObject = sonar.ping(
        DigitalPin.P1,
        DigitalPin.P2,
        PingUnit.Centimeters
    )
    basic.showString(distanceToObject + 'cm')
    basic.showIcon(IconNames.Happy)
})
