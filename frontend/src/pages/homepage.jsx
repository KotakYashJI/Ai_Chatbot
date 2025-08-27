import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from "react-redux"
import { getloginuser } from '../actions/user.action';
import { useForm } from "react-hook-form"
import { FaArrowUp } from "react-icons/fa";

const homepage = () => {
    const [question, setquestion] = useState([]);
    const [answer, setanswer] = useState("");
    const user = useSelector((state) => state.user.users);
    const { register, handleSubmit, reset, watch, formState: { errors } } = useForm();
    const dispatch = useDispatch();

    const text = watch("question");

    const handelchat = (questions) => {
        question.push(questions);
        setquestion(question);
        reset();
    };

    useEffect(() => {
    }, [question]);

    useEffect(() => {
        dispatch(getloginuser());
    }, []);

    return (
        <div className='min-h-screen min-w-full bg-gray-800 border-2 flex flex-col items-center justify-end'>
            <div className='absolute top-5 left-[25%]'>
                <span className='text-white text-xl'>{question && question.map((que, index) => {
                    return (
                        <div key={index}>{que.question}</div>
                    )
                })}</span>
            </div>
            <div className='min-h-[100px] min-w-[50%] bg-gray-600 relative border-2 rounded-2xl'>
                <div className='min-h-[100px] min-w-[100%] relative border-2 border-gray-700 rounded-2xl'>
                    <form action="" onSubmit={handleSubmit(handelchat)}>
                        <input className='min-w-[98%] m-2 outline-0 text-white text-xl bg-gray-600 rounded-xl' type="text" placeholder="Ask Question's" {...register("question", { required: "Ask Question first" })} />
                        {text?.length > 0 &&
                            <button className='h-8 w-8 flex justify-center items-center text-gray-700 bg-white border-2 rounded-2xl absolute bottom-2 right-2 text-xl'><FaArrowUp /></button>}
                    </form>
                    <div className='ml-2 flex gap-5 text-white text-xl absolute bottom-2'>
                        <button>search</button>
                        <button>Attach</button>
                        <button>Browser</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default homepage