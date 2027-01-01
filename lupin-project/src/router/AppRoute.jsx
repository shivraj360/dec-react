import React from 'react'
import {Route, Routes} from 'react-router'
import Schedule from '../components/Schedule'
import Task from '../components/Task'
import Plans from '../components/Plans'
import Form from '../components/Form'

const AppRoute = () => {
  return (
    <div>
      <Routes>
        
        <Route path='schedule' element={<Schedule />}>Schedule</Route>
        <Route path='task' element={<Task />}>Task</Route>
        <Route path='plans' element={<Plans />}>Plans</Route>
        <Route path='form' element={<Form/>}></Route>

        
      </Routes>
    </div>
  )
}

export default AppRoute
