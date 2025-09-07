// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

/**
 * @title LiquidityPool
 * @dev Automated Market Maker (AMM) for token swapping
 * @author DeFi Protocol Team
 */
contract LiquidityPool is ReentrancyGuard, Pausable, Ownable {
    using SafeERC20 for IERC20;
    
    IERC20 public immutable tokenA;
    IERC20 public immutable tokenB;
    
    uint256 public reserveA;
    uint256 public reserveB;
    uint256 public totalShares;
    uint256 public constant MINIMUM_LIQUIDITY = 10**3;
    
    mapping(address => uint256) public shares;
    
    uint256 public swapFee = 30; // 0.3% (30/10000)
    uint256 public constant MAX_FEE = 100; // 1% maximum
    
    event LiquidityAdded(address indexed provider, uint256 amountA, uint256 amountB, uint256 shares);
    event LiquidityRemoved(address indexed provider, uint256 amountA, uint256 amountB, uint256 shares);
    event Swap(address indexed user, address tokenIn, uint256 amountIn, address tokenOut, uint256 amountOut);
    event SwapFeeUpdated(uint256 newFee);
    
    constructor(address _tokenA, address _tokenB) Ownable(msg.sender) {
        require(_tokenA != _tokenB, "LiquidityPool: identical tokens");
        tokenA = IERC20(_tokenA);
        tokenB = IERC20(_tokenB);
    }
    
    /**
     * @dev Add liquidity to the pool
     */
    function addLiquidity(uint256 amountA, uint256 amountB) 
        external 
        nonReentrant 
        whenNotPaused 
        returns (uint256 liquidity) 
    {
        require(amountA > 0 && amountB > 0, "LiquidityPool: invalid amounts");
        
        tokenA.safeTransferFrom(msg.sender, address(this), amountA);
        tokenB.safeTransferFrom(msg.sender, address(this), amountB);
        
        if (totalShares == 0) {
            // First liquidity provider
            liquidity = sqrt(amountA * amountB) - MINIMUM_LIQUIDITY;
            shares[address(0)] = MINIMUM_LIQUIDITY; // Lock minimum liquidity
            totalShares = liquidity + MINIMUM_LIQUIDITY;
        } else {
            // Calculate liquidity based on existing pool
            liquidity = min(
                (amountA * totalShares) / reserveA,
                (amountB * totalShares) / reserveB
            );
            totalShares += liquidity;
        }
        
        require(liquidity > 0, "LiquidityPool: insufficient liquidity minted");
        
        shares[msg.sender] += liquidity;
        reserveA += amountA;
        reserveB += amountB;
        
        emit LiquidityAdded(msg.sender, amountA, amountB, liquidity);
    }
    
    /**
     * @dev Remove liquidity from the pool
     */
    function removeLiquidity(uint256 liquidity) 
        external 
        nonReentrant 
        returns (uint256 amountA, uint256 amountB) 
    {
        require(liquidity > 0, "LiquidityPool: invalid liquidity");
        require(shares[msg.sender] >= liquidity, "LiquidityPool: insufficient shares");
        
        amountA = (liquidity * reserveA) / totalShares;
        amountB = (liquidity * reserveB) / totalShares;
        
        require(amountA > 0 && amountB > 0, "LiquidityPool: insufficient liquidity burned");
        
        shares[msg.sender] -= liquidity;
        totalShares -= liquidity;
        reserveA -= amountA;
        reserveB -= amountB;
        
        tokenA.safeTransfer(msg.sender, amountA);
        tokenB.safeTransfer(msg.sender, amountB);
        
        emit LiquidityRemoved(msg.sender, amountA, amountB, liquidity);
    }
    
    /**
     * @dev Swap tokenA for tokenB
     */
    function swapAForB(uint256 amountIn, uint256 minAmountOut) 
        external 
        nonReentrant 
        whenNotPaused 
        returns (uint256 amountOut) 
    {
        require(amountIn > 0, "LiquidityPool: invalid input amount");
        
        amountOut = getAmountOut(amountIn, reserveA, reserveB);
        require(amountOut >= minAmountOut, "LiquidityPool: insufficient output amount");
        
        tokenA.safeTransferFrom(msg.sender, address(this), amountIn);
        tokenB.safeTransfer(msg.sender, amountOut);
        
        reserveA += amountIn;
        reserveB -= amountOut;
        
        emit Swap(msg.sender, address(tokenA), amountIn, address(tokenB), amountOut);
    }
    
    /**
     * @dev Swap tokenB for tokenA
     */
    function swapBForA(uint256 amountIn, uint256 minAmountOut) 
        external 
        nonReentrant 
        whenNotPaused 
        returns (uint256 amountOut) 
    {
        require(amountIn > 0, "LiquidityPool: invalid input amount");
        
        amountOut = getAmountOut(amountIn, reserveB, reserveA);
        require(amountOut >= minAmountOut, "LiquidityPool: insufficient output amount");
        
        tokenB.safeTransferFrom(msg.sender, address(this), amountIn);
        tokenA.safeTransfer(msg.sender, amountOut);
        
        reserveB += amountIn;
        reserveA -= amountOut;
        
        emit Swap(msg.sender, address(tokenB), amountIn, address(tokenA), amountOut);
    }
    
    /**
     * @dev Calculate output amount for a given input
     */
    function getAmountOut(uint256 amountIn, uint256 reserveIn, uint256 reserveOut) 
        public 
        view 
        returns (uint256 amountOut) 
    {
        require(amountIn > 0, "LiquidityPool: invalid input amount");
        require(reserveIn > 0 && reserveOut > 0, "LiquidityPool: insufficient liquidity");
        
        uint256 amountInWithFee = amountIn * (10000 - swapFee);
        uint256 numerator = amountInWithFee * reserveOut;
        uint256 denominator = (reserveIn * 10000) + amountInWithFee;
        amountOut = numerator / denominator;
    }
    
    /**
     * @dev Get current pool reserves
     */
    function getReserves() external view returns (uint256, uint256) {
        return (reserveA, reserveB);
    }
    
    /**
     * @dev Update swap fee (only owner)
     */
    function updateSwapFee(uint256 newFee) external onlyOwner {
        require(newFee <= MAX_FEE, "LiquidityPool: fee too high");
        swapFee = newFee;
        emit SwapFeeUpdated(newFee);
    }
    
    /**
     * @dev Pause the contract
     */
    function pause() external onlyOwner {
        _pause();
    }
    
    /**
     * @dev Unpause the contract
     */
    function unpause() external onlyOwner {
        _unpause();
    }
    
    // Helper functions
    function min(uint256 a, uint256 b) private pure returns (uint256) {
        return a < b ? a : b;
    }
    
    function sqrt(uint256 y) private pure returns (uint256 z) {
        if (y > 3) {
            z = y;
            uint256 x = y / 2 + 1;
            while (x < z) {
                z = x;
                x = (y / x + x) / 2;
            }
        } else if (y != 0) {
            z = 1;
        }
    }
}