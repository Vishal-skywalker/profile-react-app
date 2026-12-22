import './App.css'
import Content from './Components/Content'
import Profile from './Components/Profile'
import MessageDrop from './Components/MessageDrop'

function V1App() {
  return (
    <div className="flex flex-col md:flex-row h-screen">
      <div className="w-full md:w-3/10 h-auto md:h-screen bg-gray-100 p-4">
        <Profile />
        <p className="mt-6 text-center text-sm">
          <a href="/v2" className="text-blue-600">Open portfolio v2</a>
        </p>
      </div>
      <div className="w-full md:w-7/10 h-auto md:h-screen md:overflow-auto p-4">
        <Content />
      </div>
      <MessageDrop />
    </div>
  )
}

export default V1App
