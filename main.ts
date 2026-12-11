function turn_180 () {
    TinkerBott.stopcar()
    TinkerBott.motors(speed * 0.75, (0 - speed) * 0.75)
    basic.pause(100)
    TinkerBott.stopcar()
}
function is_car_on_pad () {
    return left_sensor < zone_on_paper && right_sensor < zone_on_paper
}
function normal_tracking () {
    let right_sensor_trim = 0
    let left_sensor_trim = 0
    if (left_sensor >= zone_on_black) {
        last_side_black = 1
    } else if (right_sensor >= zone_on_black) {
        last_side_black = 2
    }
    error = left_sensor - left_sensor_trim - (right_sensor - right_sensor_trim)
    correction = error * sensitivity
    if (Math.abs(error) < deadzone) {
        correction = 0
    }
    TinkerBott.motors(speed * left_trim - correction, speed * right_trim + correction)
}
function is_car_off_ground () {
    return left_sensor > zone_picked_up && right_sensor > zone_picked_up
}
function debug () {
    serial.writeValue("left", left_sensor)
    serial.writeValue("right", right_sensor)
    serial.writeValue("error", error)
    serial.writeValue("correction", correction)
}
let correction = 0
let error = 0
let last_side_black = 0
let right_sensor = 0
let left_sensor = 0
let speed = 0
let deadzone = 0
let sensitivity = 0
let right_trim = 0
let left_trim = 0
let zone_on_paper = 0
let zone_on_black = 0
let zone_picked_up = 0
// sensor values higher than this number means car has been picked up
zone_picked_up = 1000
// sensor values higher than this number but lower than zone_picked_up means car is on a line
zone_on_black = 500
// sensor values higher than this number but lower than zone_on_black means car is off the line and on paper
zone_on_paper = 200
// sensor values higher than this number but lower than zone_on_paper means car is on pad
let zone_on_pad = 5
// use this to reduce power to left wheel so it matches speed of right
left_trim = 1
// use this to reduce power to right whell so it matches speed of left
right_trim = 1
// set how strong the car reacts when it goes off track
sensitivity = 0.15
// reduce jitter as car moves by ignoring tiny errors
deadzone = 10
// general speed of car. do not set close to 100
speed = 65
basic.forever(function () {
    left_sensor = TinkerBott.tracking(TinkerBott.MbPins.Left)
    right_sensor = TinkerBott.tracking(TinkerBott.MbPins.Right)
    if (is_car_off_ground() == true) {
        TinkerBott.stopcar()
        return
    }
    if (is_car_on_pad() == true) {
        turn_180()
        return
    }
    if (left_sensor >= zone_on_black && right_sensor >= zone_on_black) {
        TinkerBott.stopcar()
        return
    }
    normal_tracking()
})
