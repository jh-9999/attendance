import * as Date from "../src/utils/date.js"
import * as Data from "../src/utils/data.js"

import {
  validateOpen,
  validateTimeFormat,
  getAttendanceStatus,
  validateDayoff,
  validateDay
} from "../src/models/attendanceRule.js"

import { validateAlreadyAttendedToday } from "../src/utils/validation.js"

jest.mock("../src/utils/date.js", () => ({
  getDate: jest.fn(),
  getDay: jest.fn(),
  getDayOfWeek: jest.fn(),
  getMonth: jest.fn(),
}))

jest.mock("../src/utils/data.js", () => ({
  data: jest.fn(),
}))

test('출석할 때 토요일이면, 에러를 던진다.', () => {
  Date.getDayOfWeek.mockReturnValue('토요일')

  expect(() => validateDayoff()).toThrow(Error)
});

test('출석할 때 일요일이면, 에러를 던진다.', () => {
  Date.getDayOfWeek.mockReturnValue("일요일")

  expect(() => validateDayoff()).toThrow(Error)
})

test('출석할 때 공휴일(25일)이면, 에러를 던진다.', () =>{
  Date.getDay.mockReturnValue(25)

  expect(() => validateDayoff()).toThrow(Error)
})

test('주말과 공휴일이 아니면, 에러를 던지지 않는다.', () => {
  Date.getDayOfWeek.mockReturnValue("월요일")
  Date.getDay.mockReturnValue(10)

  expect(()=>validateDayoff()).not.toThrow()
})

describe('validateOpen', () =>{
  test('출석시 08:00 이전이면, 에러를 던진다', () => {
    expect(() => validateOpen("07:59")).toThrow(Error)
  })
  test('출석시 23:00 이후이면, 에러를 던진다.', () => {
    expect(() => validateOpen("23:01")).toThrow(Error)
  })
  test('출석시 08:00 ~ 23:00 사이 이면, 에러를 던지지 않는다.',() => {
    expect(() => validateOpen("08:00")).not.toThrow()
  })
})

describe('validateTimeFormat', () => {
  test('입력 시간 길이가 4이하 이면, 에러를 던진다.', () => {
    expect(()=> validateTimeFormat("00:0")).toThrow(Error)
  })
  test('입력 시간 길이가 6이상 이면, 에러를 던진다.', () => {
    expect(() => validateTimeFormat("00:000")).toThrow(Error)
  })
  test('입력 시간 길이가 5이면, 에러를 던지지 않는다.', () => {
    expect(() => validateTimeFormat("00:00")).not.toThrow()
  })
  test('입력 시간 2번째 인덱스가 콜론(:)이 아니면, 에러를 던진다', () => {
    expect(() => validateTimeFormat("00;00")).toThrow(Error)
  })
  test('입력 시간 HH가 24 이상이면, 에러를 던진다', () => {
    expect(() => validateTimeFormat("24:00")).toThrow(Error)
  })
  test('입력 시간 HH가 23 이하면, 에러를 던지지 않는다.', () => {
    expect(() => validateTimeFormat("23:00")).not.toThrow()
  })
  test('입력 시간 HH에 숫자 외 다른 문자가 들어가면, 에러를 던진다.', () => {
    expect(() => validateTimeFormat("d-:00")).toThrow(Error)
  })
  test('입력 시간 MM이 60 이상이면, 에러를 던진다.', () => {
    expect(() => validateTimeFormat("00:60")).toThrow(Error)
  })
  test('입력 시간 MM이 59 이하면, 에러를 던지지 않는다.', () => {
    expect(() => validateTimeFormat("00:59")).not.toThrow()
  })
  test('입력 시간 MM에 숫자 외 다른 문자가 들어가면, 에러를 던진다.', () => {
    expect(() => validateTimeFormat("00:-d")).toThrow(Error)
  })
})

describe('getAttendanceStatus', () => {
  test('월요일 13:30 초과는 결석을 반환한다.', () => {
    expect(getAttendanceStatus('월요일', '13:31')).toBe('결석')
  })
  test('월요일 13:05 초과는 지각을 반환한다.', () => {
    expect(getAttendanceStatus('월요일', '13:06')).toBe('지각');
  })
  test('화요일 ~ 금요일 10:30 초과는 결석을 반환한다.', () => {
    expect(getAttendanceStatus('화요일', '10:31')).toBe('결석')
  })
  test('화요일 ~ 금요일 10:05 초과는 지각을 반환한다.', () => {
    expect(getAttendanceStatus('화요일', '10:06')).toBe('지각')
  })
  test('월요일 13:05 이하는 출석을 반환한다.', () => {
    expect(getAttendanceStatus('월요일', '13:05')).toBe('출석')
  })
  test('화요일 ~ 금요일 10:05 이하는 출석을 반환한다.', () => {
    expect(getAttendanceStatus('화요일', '10:05')).toBe('출석')
  })
})

describe('validateAlreadyAttendedToday', () => {
  test('오늘 출석한 기록이 있다면, 에러를 반환한다.', () => {
    Date.getDate.mockReturnValue('2025-12-22T04:32:11.171Z');
    Data.data.mockReturnValue([
      { nickname: '쿠키', datetime: '2025-12-22 10:08' },
    ])
    expect(() => validateAlreadyAttendedToday('쿠키')).toThrow("[ERROR] 이미 출석을 확인하였습니다. 필요한 경우 수정 기능을 이용해 주세요.")
  })
  test('오늘 출석한 기록이 없다면, 에러를 던지지 않는다.', () =>{
    Date.getDate.mockReturnValue('2025-12-22T04:32:11.171Z');
    Data.data.mockReturnValue([
      { nickname: '쿠키', datetime: '2025-12-21 10:08' }
    ])
    expect(() => validateAlreadyAttendedToday('쿠키')).not.toThrow();
  })
  test('오늘 출석한 기록이 있지만 닉네임이 다르다면, 에러를 던지지 않는다.', () => {
    Date.getDate.mockReturnValue('2025-12-22T04:32:11.171Z');
    Data.data.mockReturnValue([
      { nickname: '쿠키', datetime: '2025-12-22 10:08' }
    ])
    expect(() => validateAlreadyAttendedToday('이든')).not.toThrow();
  })
})

describe("validateDay", () => {
  test("숫자 외 다른 문자가 들어가면, 에러를 반환한다.", () => {
    Data.data.mockReturnValue([
      { nickname: '쿠키', datetime: '2025-12-22 10:08' }
    ])
    expect(() => validateDay("구9","쿠키")).toThrow("[ERROR] 잘못된 형식을 입력하였습니다.")
  })
  test("숫자만 들어가 있다면, 에러를 던지지 않는다.", () => {
    Data.data.mockReturnValue([
      { nickname: '쿠키', datetime: '2025-12-22 10:08' }
    ])
    expect(() => validateDay("22","쿠키")).not.toThrow()
  })
  test("해당 닉네임의 출석 기록이 존재하지 않으면 에러를 반환한다.", () => {
    Data.data.mockReturnValue([
      { nickname: '쿠키', datetime: '2025-12-22 10:08' }
    ])
    expect(() => validateDay("8", "쿠키")).toThrow("[ERROR] 해당 출석 기록이 존재하지 않습니다.")
  })
  test("존재하는 날짜(일) 입력하면, 에러를 던지지 않는다", () => {
    Data.data.mockReturnValue([
      { nickname: '쿠키', datetime: '2025-12-22 10:08' }
    ])
    expect(() => validateDay("22", "쿠키")).not.toThrow()
  })
})