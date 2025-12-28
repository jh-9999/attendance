import { getDate } from "./date.js"
import { data } from "./data.js"

export function validateNotEmpty(value) {
  const input = value.trim()
  if(!input) throw new Error("[ERROR] 값을 입력해주세요.")
}

export function validateMainMenuFormat(value) {
  if(value === "1" || value === "2" || value === "3" || value === "4" || value === "Q"){
    return
  };
  throw new Error("[ERROR] 잘못된 형식을 입력하였습니다.")
};


export function validateAlreadyAttendedToday(value) {
  const today = getDate().slice(0,10);
  const attendance = data();
  
  for(const item of attendance){
    if(item.nickname === value && item.datetime.includes(today)){
      throw new Error("[ERROR] 이미 출석을 확인하였습니다. 필요한 경우 수정 기능을 이용해 주세요.")
    }
  }
}