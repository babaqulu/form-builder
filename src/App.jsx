import './App.css'
import React, { useState } from 'react'
import Navbar from './components/Navbar'
import BuilderView from './components/BuilderView'
import PreviewView from './components/PreviewView'

function App() {
  const [openSelector, setOpenSelector] = useState(false)
  const [isPublishOpen, setIsPublishOpen] = useState(false);
  const [mode, setMode] = useState("edit");
  //----- Qalanlar -----//
  //Field siralamada asagi ve ya yuxari etmek funksiyasi qalib
  //Yaradilan field sol barda settings cixmalidir
  //Yuxaridaki buttonlar islemelidir
  


  return (
    <>
    <header>
      <Navbar
      mode={mode}
      onEdit={() => setMode("edit")}
      onPreview={() => setMode("preview")}
      onPublish={() => setIsPublishOpen(true)} />
    </header>
      {mode === "edit" ? (
        <BuilderView
          openSelector={openSelector}
          setOpenSelector={setOpenSelector}
          isPublishOpen={isPublishOpen}
          setIsPublishOpen={setIsPublishOpen}
        />
      ) : (
        <PreviewView />
      )}
    </>
  )
}

export default App
