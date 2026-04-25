// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract MockDexRouter {
    // Fixed-rate mock: 1 tokenIn = rate / 1e18 tokenOut. tokenOut must be funded.
    uint256 public rate = 91 * 1e16; // 0.91 — typical USD->EUR
    function setRate(uint256 r) external { rate = r; }

    function exactInputSingle(
        address tokenIn,
        address tokenOut,
        uint256 amountIn,
        uint256 amountOutMinimum,
        address recipient
    ) external returns (uint256 amountOut) {
        IERC20(tokenIn).transferFrom(msg.sender, address(this), amountIn);
        amountOut = (amountIn * rate) / 1e18;
        require(amountOut >= amountOutMinimum, "slippage");
        IERC20(tokenOut).transfer(recipient, amountOut);
    }
}
