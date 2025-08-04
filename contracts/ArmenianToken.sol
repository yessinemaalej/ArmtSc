// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract ArmenianToken is ERC20, Ownable {
    address public charityWallet;
    uint256 public constant TOTAL_SUPPLY = 1_000_000_000 * 10**18;
    uint256 public constant CHARITY_PERCENT = 10;

    mapping(address => bool) public isDexPair;

    event CharityTransferred(address indexed buyer, uint256 charityAmount);

    constructor(address _charityWallet)
        ERC20("ArmenianToken", "ARMT")
        Ownable(msg.sender)
    {
        require(_charityWallet != address(0), "Invalid charity wallet");
        charityWallet = _charityWallet;
        _mint(msg.sender, TOTAL_SUPPLY);
    }

    function setDexPair(address pair, bool status) external onlyOwner {
        isDexPair[pair] = status;
    }

    function updateCharityWallet(address _newWallet) external onlyOwner {
        require(_newWallet != address(0), "Invalid address");
        charityWallet = _newWallet;
    }

    function transfer(address to, uint256 amount) public override returns (bool) {
        _customTransfer(_msgSender(), to, amount);
        return true;
    }

    function transferFrom(address from, address to, uint256 amount) public override returns (bool) {
        _spendAllowance(from, _msgSender(), amount);
        _customTransfer(from, to, amount);
        return true;
    }

    function _customTransfer(address from, address to, uint256 amount) internal {
        if (isDexPair[from] && to != charityWallet) {
            uint256 charityAmount = (amount * CHARITY_PERCENT) / 100;
            uint256 buyerAmount = amount - charityAmount;

            super._transfer(from, charityWallet, charityAmount);
            super._transfer(from, to, buyerAmount);

            emit CharityTransferred(to, charityAmount);
        } else {
            super._transfer(from, to, amount);
        }
    }
}
