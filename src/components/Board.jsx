import React, {useState} from "react";
import Square from "./Square";
const Board=()=>{
    const [state,setState]=useState(Array(9).fill(null));
    const [isXturn,setIsXturn]=useState(true);
    const checkwin=()=>{
      const line=[
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [0,3,6],
      [1,4,7],
      [2,5,8],
      [0,4,8],
      [2,4,6]
    ];
    for(let x of line)
    {
      const[a,b,c]=x;
      if(state[a]!==null && state[a]===state[b] && state[a]===state[c]){
         return state[a];
      }
    }
    return false;
    };

    const refresh=()=>{
      setState(Array(9).fill(null));
      setIsXturn(true);
    }; 
    const winner=checkwin();
    const handleClick=(index)=>{
      if(state[index]!=null){
        return;
      }

         const temp=[...state];
         temp[index]=isXturn?"X":"O";
         setState(temp);
         setIsXturn(!isXturn);
    }
    const allfilled=state.every(cell=>cell!==null);
    const draw=allfilled && !winner;

    return(
      <div className="board-cont">
      <h4>
        {winner || draw ? "Game Over..!" : `Next Turn: ${isXturn ? "X" : "O"}`}
      </h4>
        {winner?(<><h3 className="winner-glow">🎉 Hurray! {winner} Won!</h3>
         <button className="btn" onClick={refresh}>Play Again</button></>
         ):draw?(<><h3 className="winner-glow">Sorry it's a Draw</h3> <button className="btn" onClick={refresh}>Play Again</button></>):(<>       
        <div className="board-row">
            <Square onClick={()=>handleClick(0)} value={state[0]}/>
            <Square onClick={()=>handleClick(1)} value={state[1]}/>
            <Square onClick={()=>handleClick(2)} value={state[2]}/>
        </div>
        <div className="board-row">
            <Square onClick={()=>handleClick(3)} value={state[3]}/>
            <Square onClick={()=>handleClick(4)} value={state[4]}/>
            <Square onClick={()=>handleClick(5)} value={state[5]}/>
        </div>
        <div className="board-row">
            <Square onClick={()=>handleClick(6)} value={state[6]}/>
            <Square onClick={()=>handleClick(7)} value={state[7]}/>
            <Square onClick={()=>handleClick(8)} value={state[8]}/>
        </div></>)}

      </div>
    );

};
export default Board;