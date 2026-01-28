import React from 'react';
import './App.css';

const App = () => {
  const scheduleData = [
    { day: 'MONDAY',    sub1: 'DDCA',     sub2: 'DSA', sub3: 'FEDFUI',    time: '7:10 am - 12:50 pm' },
    { day: 'TUESDAY',   sub1: 'MATHS',    sub2: 'DSA', sub3: 'FEDFUI',    time: '7:10 am - 12:50 pm' },
    { day: 'WEDNESDAY', sub1: 'ENGLISH',  sub2: 'DDCA',      sub3: 'MATHS',     time: '7:10 am - 12:50 pm' },
    { day: 'THURSDAY',  sub1: 'FEDFUI',   sub2: 'DDCA',      sub3: 'ENGLISH',   time: '7:10 am - 12:50 pm' },
    { day: 'FRIDAY',    sub1: 'DSA', sub2: 'DDCA',      sub3: 'ENGLISH',   time: '7:10 am - 12:50 pm' },
    { day: 'SATURDAY',  sub1: 'MATHS',    sub2: 'FEDFUI',    sub3: 'DSA', time: '7:10 am - 12:50 pm' },
  ];

  return (
    <div className="main-container">
      <div className="brutalist-wrapper">
        <h1 className="main-title">TIMETABLE</h1>
        
        <table className="brutalist-table">
          <thead>
            <tr>
              <th>DAY</th>
              <th>SUBJECT 01</th>
              <th>SUBJECT 02</th>
              <th>SUBJECT 03</th>
              <th>DURATION</th>
            </tr>
          </thead>
          <tbody>
            {scheduleData.map((row, index) => (
              <tr key={index}>
                <td className="day-col">{row.day}</td>
                <td className="sub-col">{row.sub1}</td>
                <td className="sub-col">{row.sub2}</td>
                <td className="sub-col">{row.sub3}</td>
                <td className="time-col">{row.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;