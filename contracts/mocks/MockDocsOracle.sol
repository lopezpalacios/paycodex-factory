// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
contract MockDocsOracle {
    mapping(bytes32 => bool) public ok;
    function set(bytes32 id, bool v) external { ok[id] = v; }
    function isCompliant(bytes32 id) external view returns (bool) { return ok[id]; }
}
