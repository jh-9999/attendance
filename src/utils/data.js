import fs from 'fs';
import { getDate } from './date.js'

const FILE = "./public/attendances.csv"

export function data() {
  const csvText = fs.readFileSync(FILE,'utf-8');
  const row = csvText.trim().split('\n');
  const header = row[0].split(',');

  return row.slice(1).map(r => {
    const rowCols = r.split(',');
    const obj = {};

    header.forEach((header, index) => {
      obj[header] = rowCols[index]
    })
    
    return obj
  })
}

export function writeAttendance(nickname,time) {
  const today = getDate().slice(0,10);
  const newRow = `${nickname},${today} ${time}\n`

  fs.appendFileSync('./public/attendances.csv', newRow,'utf-8');
}

export function editAttendanceCsv(inputNickname, beforeDate, afterTime) {
  const text = fs.readFileSync(FILE, "utf-8");
  const lines = text.replace(/\r\n/g, "\n").split("\n");

  const prefix = inputNickname + "," + beforeDate;

  for (let i = 1; i < lines.length; i++) {
    if (lines[i].startsWith(prefix)) {
      lines[i] = inputNickname + "," + beforeDate + afterTime;
      break;
    }
  }

  let out = lines.join("\n");
  if (text.endsWith("\n") || text.endsWith("\r\n")) {
    out += "\n";
  }

  fs.writeFileSync(FILE, out, "utf-8");
}

export function attendanceRecordByNickname(inputNickname){
  const date = data();
  const attendanceRecord = [];

  for(const item of date){
    if(item.nickname === inputNickname){
      attendanceRecord.push(item)
    }
  }
  return attendanceRecord
}

export function getAttendanceNickname(){
  const userData = data();
  let nickname = []
  for(const item of userData){
    nickname.push(item.nickname)
  }
  
  let result = [...new Set(nickname)]

  return result
}

export function getOnlyTimedateByNickname(userNickname){
  let attendanceData = data()
  let datetime = []

  for(const item of attendanceData){
    if(item.nickname === userNickname){
      datetime.push(item.datetime)
    }
  }
  return datetime
}