// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
contract MockTriggerOracle {
    mapping(bytes32 => bool) public flag;
    function set(bytes32 id, bool v) external { flag[id] = v; }
    function triggered(bytes32 id) external view returns (bool) { return flag[id]; }
}
