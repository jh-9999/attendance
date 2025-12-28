import AttendanceMain from "./controllers/attendanceMain.js";
import {
  data
} from "./utils/data.js"

class App {
  async run() {
    const attendanceMain = new AttendanceMain()
    return await attendanceMain.run()
  }
}

export default App;
