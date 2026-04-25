// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
contract MockKPIOracle {
    mapping(bytes32 => int16) public deltaBps;
    function set(bytes32 id, int16 v) external { deltaBps[id] = v; }
    function spreadAdjustmentBps(bytes32 id) external view returns (int16) { return deltaBps[id]; }
}
