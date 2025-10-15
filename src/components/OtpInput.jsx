import React, { useEffect, useRef, useState } from 'react'

const OtpInput = ({otpLength=6}) => {
    const [otpFields, setOtpFields] = useState(Array.from({length: otpLength}).fill(""));
    const inputRef = useRef(new Array(otpFields).fill(null));

    useEffect(() => {
        inputRef.current[0].focus();

        // Cleaning up the ref on unmouting the component
        return () => {
            inputRef.current = null;
        }
    }, []);

    const handleKeyDown = (e, index) => {
        const key = e.key;
        if (!isNaN(key)) {
            setOtpFields((prevValue) => [
                ...prevValue.slice(0, index),
                key,
                ...prevValue.slice(index + 1)
            ]);
            if (index < otpFields.length-1) {
                inputRef.current[index+1].focus();
            }
        }
        if (key === "Backspace") {
            setOtpFields((prevValue) => [
                ...prevValue.slice(0, index),
                "",
                ...prevValue.slice(index + 1)
            ]);
            if (index > 0) {
                inputRef.current[index-1].focus();
            }
        }
        if (key === "ArrowLeft" && index > 0) {
            inputRef.current[index-1].focus();
        }
        if (key === "ArrowRight" && index < otpFields.length-1) {
            inputRef.current[index+1].focus();
        }
    };

  return (
    <div className='otp-container'>
        {
            otpFields?.map((otp, index) => {
                return (
                    <input
                        key={index}
                        className='otp-input'
                        type='text'
                        value={otp}
                        readOnly
                        ref={(currentRef) => inputRef.current[index] = currentRef}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                        aria-valuenow={otp}
                    />
                )
            })
        }
    </div>
  )
}

export default OtpInput