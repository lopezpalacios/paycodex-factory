// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
contract MockIdentityRegistry {
    mapping(address => bool) public verified;
    function setVerified(address a, bool v) external { verified[a] = v; }
    function isVerified(address a) external view returns (bool) { return verified[a]; }
}
