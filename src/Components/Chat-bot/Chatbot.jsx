import axios from 'axios'
import React, { use } from 'react'
import { useState, useEffect } from 'react'

const Chatbot = () => {


    const [data, setData] = useState('')
    const [question, setQuestion] = useState('')
    const [inputValue, setInputValue] = useState('')

    useEffect(() => {
      if (!question) return; // if question is already set, don't set it again

    const timer = setTimeout(() => {
      // Create a separate async function
      const getResponse = async () => {
        try {
          const response = await axios({
        url: "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyAnO1DOAqlaw9gUX5i0sZ-zTL0p6lKpERs",
        method: 'post',
        data: {
            "contents": [
                {
                    "parts": [
                        {
                            "text": question
                        }
                    ]
                }
            ]
        }
    })
    console.log('Response:', response.data);
          setData((await response)['data']['candidates'][0]['content']['parts'][0]['text']);
        } catch (err) {
          console.error('Error calling API:', err);
        }
      };
      setQuestion(question)
      ;

      getResponse(); // call the async function
    }, 5000); // wait 5 seconds before sending

    return () => clearTimeout(timer); // cancel if question changes before 5s

    }, [question])
    async function fetchChatbotResponse() {
    //       const response = axios({
    //     url: "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyAnO1DOAqlaw9gUX5i0sZ-zTL0p6lKpERs",
    //     method: 'post',
    //     data: {
    //         "contents": [
    //             {
    //                 "parts": [
    //                     {
    //                         "text": question
    //                     }
    //                 ]
    //             }
    //         ]
    //     }
    // })
    // console.log('Response:', (await response).data);

    // console.log('Response:', await response[data][candidates][0][contents][parts]);
        
    }

    // fetchChatbotResponse()

    // when clicking send
  const handleSend = () => {
    if (inputValue.trim() === "") return; // avoid empty
    setQuestion(inputValue); // ✅ set final question
    setInputValue("");       // clear textarea
  };
  

  

  return (
    <div>
      <div style={styles.responseBox}>
        <textarea style={styles.textarea} name="" id="" value={inputValue} onChange={e => setInputValue(e.target.value)}></textarea>
        {!question ? (
          <>
            <h2 style={styles.responseHeading}>📩 Gemini Response</h2>
            <h4 style={styles.responseSubheading}>Here's what Gemini says:</h4>
          </>
        ) : (
          <h2 style={styles.responseHeading}>💬{question ? question: ''}</h2>
        )}
        <button onClick={handleSend}>Send</button>
        <p style={styles.responseText}>{data}</p>
      </div>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '700px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
  },
  mainHeading: {
    fontSize: '32px',
    color: '#222',
    marginBottom: '10px',
  },
  subHeading: {
    fontSize: '20px',
    color: '#666',
    marginBottom: '10px',
  },
  textarea: {
    width: '100%',
    height: '150px',
    padding: '10px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    marginBottom: '20px',
  },
  responseBox: {
    backgroundColor: '#f4f4f4',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 1px 5px rgba(0,0,0,0.1)',
  },
  responseHeading: {
    fontSize: '24px',
    color: '#333',
    marginBottom: '8px',
  },
  responseSubheading: {
    fontSize: '18px',
    color: '#555',
    marginBottom: '12px',
  },
  responseText: {
    fontSize: '16px',
    color: '#444',
    lineHeight: '1.6',
    whiteSpace: 'pre-line', // allows \n formatting
  },
};

export default Chatbot