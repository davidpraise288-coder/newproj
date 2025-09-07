import { expect } from "chai";
import { ethers } from "hardhat";
import { DefiToken, StakingPool } from "../typechain-types";
import { SignerWithAddress } from "@nomicfoundation/hardhat-ethers/signers";
import { time } from "@nomicfoundation/hardhat-network-helpers";

describe("StakingPool", function () {
  let defiToken: DefiToken;
  let stakingPool: StakingPool;
  let owner: SignerWithAddress;
  let addr1: SignerWithAddress;
  let addr2: SignerWithAddress;

  const REWARD_DURATION = 7 * 24 * 60 * 60; // 7 days
  const INITIAL_REWARD = ethers.parseEther("10000");

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    
    // Deploy DeFi Token
    const DefiToken = await ethers.getContractFactory("DefiToken");
    defiToken = await DefiToken.deploy();
    await defiToken.waitForDeployment();
    
    // Deploy Staking Pool
    const StakingPool = await ethers.getContractFactory("StakingPool");
    stakingPool = await StakingPool.deploy(
      await defiToken.getAddress(),
      await defiToken.getAddress()
    );
    await stakingPool.waitForDeployment();
    
    // Setup initial state
    await defiToken.transfer(addr1.address, ethers.parseEther("1000"));
    await defiToken.transfer(addr2.address, ethers.parseEther("1000"));
    await defiToken.transfer(await stakingPool.getAddress(), INITIAL_REWARD);
    
    // Approve staking pool to spend tokens
    await defiToken.connect(addr1).approve(await stakingPool.getAddress(), ethers.parseEther("1000"));
    await defiToken.connect(addr2).approve(await stakingPool.getAddress(), ethers.parseEther("1000"));
  });

  describe("Deployment", function () {
    it("Should set correct staking and rewards tokens", async function () {
      expect(await stakingPool.stakingToken()).to.equal(await defiToken.getAddress());
      expect(await stakingPool.rewardsToken()).to.equal(await defiToken.getAddress());
    });

    it("Should set owner correctly", async function () {
      expect(await stakingPool.owner()).to.equal(owner.address);
    });

    it("Should have correct initial values", async function () {
      expect(await stakingPool.totalStaked()).to.equal(0);
      expect(await stakingPool.rewardRate()).to.equal(100);
    });
  });

  describe("Staking", function () {
    it("Should allow users to stake tokens", async function () {
      const stakeAmount = ethers.parseEther("100");
      
      await expect(stakingPool.connect(addr1).stake(stakeAmount))
        .to.emit(stakingPool, "Staked")
        .withArgs(addr1.address, stakeAmount);
      
      expect(await stakingPool.balances(addr1.address)).to.equal(stakeAmount);
      expect(await stakingPool.totalStaked()).to.equal(stakeAmount);
    });

    it("Should not allow staking below minimum", async function () {
      const minimumStake = await stakingPool.minimumStake();
      const belowMinimum = minimumStake - ethers.parseEther("0.1");
      
      await expect(
        stakingPool.connect(addr1).stake(belowMinimum)
      ).to.be.revertedWith("StakingPool: amount below minimum");
    });

    it("Should not allow staking above maximum", async function () {
      const maximumStake = await stakingPool.maximumStake();
      const aboveMaximum = maximumStake + ethers.parseEther("1");
      
      await expect(
        stakingPool.connect(addr1).stake(aboveMaximum)
      ).to.be.revertedWith("StakingPool: exceeds maximum stake");
    });

    it("Should not allow staking zero amount", async function () {
      await expect(
        stakingPool.connect(addr1).stake(0)
      ).to.be.revertedWith("StakingPool: cannot stake 0");
    });
  });

  describe("Withdrawing", function () {
    beforeEach(async function () {
      await stakingPool.connect(addr1).stake(ethers.parseEther("100"));
    });

    it("Should allow users to withdraw staked tokens", async function () {
      const withdrawAmount = ethers.parseEther("50");
      
      await expect(stakingPool.connect(addr1).withdraw(withdrawAmount))
        .to.emit(stakingPool, "Withdrawn")
        .withArgs(addr1.address, withdrawAmount);
      
      expect(await stakingPool.balances(addr1.address)).to.equal(ethers.parseEther("50"));
      expect(await stakingPool.totalStaked()).to.equal(ethers.parseEther("50"));
    });

    it("Should not allow withdrawing more than staked", async function () {
      await expect(
        stakingPool.connect(addr1).withdraw(ethers.parseEther("200"))
      ).to.be.revertedWith("StakingPool: insufficient balance");
    });

    it("Should not allow withdrawing zero amount", async function () {
      await expect(
        stakingPool.connect(addr1).withdraw(0)
      ).to.be.revertedWith("StakingPool: cannot withdraw 0");
    });
  });

  describe("Rewards", function () {
    beforeEach(async function () {
      await stakingPool.notifyRewardAmount(INITIAL_REWARD);
      await stakingPool.connect(addr1).stake(ethers.parseEther("100"));
    });

    it("Should calculate rewards correctly", async function () {
      // Fast forward time
      await time.increase(24 * 60 * 60); // 1 day
      
      const earned = await stakingPool.earned(addr1.address);
      expect(earned).to.be.gt(0);
    });

    it("Should allow users to claim rewards", async function () {
      await time.increase(24 * 60 * 60); // 1 day
      
      const earned = await stakingPool.earned(addr1.address);
      const initialBalance = await defiToken.balanceOf(addr1.address);
      
      await expect(stakingPool.connect(addr1).getReward())
        .to.emit(stakingPool, "RewardPaid")
        .withArgs(addr1.address, earned);
      
      const finalBalance = await defiToken.balanceOf(addr1.address);
      expect(finalBalance).to.equal(initialBalance + earned);
    });

    it("Should distribute rewards proportionally", async function () {
      // Second user stakes double the amount
      await stakingPool.connect(addr2).stake(ethers.parseEther("200"));
      
      await time.increase(24 * 60 * 60); // 1 day
      
      const earned1 = await stakingPool.earned(addr1.address);
      const earned2 = await stakingPool.earned(addr2.address);
      
      // addr2 should earn approximately twice as much as addr1
      expect(earned2).to.be.closeTo(earned1 * 2n, ethers.parseEther("1"));
    });
  });

  describe("Reward Management", function () {
    it("Should allow owner to notify reward amount", async function () {
      await expect(stakingPool.notifyRewardAmount(INITIAL_REWARD))
        .to.emit(stakingPool, "RewardAdded")
        .withArgs(INITIAL_REWARD);
    });

    it("Should not allow non-owner to notify reward amount", async function () {
      await expect(
        stakingPool.connect(addr1).notifyRewardAmount(INITIAL_REWARD)
      ).to.be.revertedWith("Ownable: caller is not the owner");
    });

    it("Should allow owner to update reward rate", async function () {
      const newRate = 200;
      await expect(stakingPool.updateRewardRate(newRate))
        .to.emit(stakingPool, "RewardRateUpdated")
        .withArgs(newRate);
      
      expect(await stakingPool.rewardRate()).to.equal(newRate);
    });
  });

  describe("Exit", function () {
    beforeEach(async function () {
      await stakingPool.notifyRewardAmount(INITIAL_REWARD);
      await stakingPool.connect(addr1).stake(ethers.parseEther("100"));
      await time.increase(24 * 60 * 60); // 1 day
    });

    it("Should allow users to exit (withdraw all and claim rewards)", async function () {
      const stakedAmount = await stakingPool.balances(addr1.address);
      const earned = await stakingPool.earned(addr1.address);
      const initialBalance = await defiToken.balanceOf(addr1.address);
      
      await stakingPool.connect(addr1).exit();
      
      expect(await stakingPool.balances(addr1.address)).to.equal(0);
      expect(await stakingPool.rewards(addr1.address)).to.equal(0);
      
      const finalBalance = await defiToken.balanceOf(addr1.address);
      expect(finalBalance).to.equal(initialBalance + stakedAmount + earned);
    });
  });

  describe("Pausable", function () {
    it("Should allow owner to pause staking", async function () {
      await stakingPool.pause();
      
      await expect(
        stakingPool.connect(addr1).stake(ethers.parseEther("100"))
      ).to.be.revertedWith("Pausable: paused");
    });

    it("Should allow withdrawals when paused", async function () {
      await stakingPool.connect(addr1).stake(ethers.parseEther("100"));
      await stakingPool.pause();
      
      await expect(
        stakingPool.connect(addr1).withdraw(ethers.parseEther("50"))
      ).to.not.be.reverted;
    });
  });

  describe("Emergency Functions", function () {
    beforeEach(async function () {
      await stakingPool.connect(addr1).stake(ethers.parseEther("100"));
      await stakingPool.pause();
    });

    it("Should allow owner to emergency withdraw when paused", async function () {
      const contractBalance = await defiToken.balanceOf(await stakingPool.getAddress());
      const ownerInitialBalance = await defiToken.balanceOf(owner.address);
      
      await stakingPool.emergencyWithdraw();
      
      const ownerFinalBalance = await defiToken.balanceOf(owner.address);
      expect(ownerFinalBalance).to.equal(ownerInitialBalance + contractBalance);
    });

    it("Should not allow emergency withdraw when not paused", async function () {
      await stakingPool.unpause();
      
      await expect(
        stakingPool.emergencyWithdraw()
      ).to.be.revertedWith("Pausable: not paused");
    });
  });
});