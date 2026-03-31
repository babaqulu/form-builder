import React from 'react'
import { useFormStore } from '../formSelector/formSelect';
import WithoutFields from './WithoutFields';
import WithFields from './WithFields';
import PublishModal from './PublishModal';



function BuilderView({openSelector,setOpenSelector, isPublishOpen, setIsPublishOpen}) {
    const fields = useFormStore((s)=>s.fields)
  return (
    <>
      
    {fields.length===0 ? 
        <WithoutFields openSelector={openSelector} setOpenSelector={setOpenSelector}/>
          :
          <WithFields openSelector={openSelector} setOpenSelector={setOpenSelector}/>
          }
      <PublishModal
        open={isPublishOpen}
        onClose={() => setIsPublishOpen(false)}
      />

    </>
  )
}

export default BuilderView
