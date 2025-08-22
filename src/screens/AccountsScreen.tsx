import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, TextInput, Modal, Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Header from '../components/Header';
import GradientBg from '../components/GradientBg';
import AccountCard from '../components/AccountCard';
import CreateAccount2 from '../components/Accounts/CreateAccount2';
import AccountSuccess from '../components/Accounts/AccountSuccess';
import CreateAccount1 from '../components/Accounts/CreateAccount1';
import CreateAccount3 from '../components/Accounts/CreateAccount3';
import AccountDetailsModal from '../components/Accounts/AccountDetailsModal';

const { width, height } = Dimensions.get('window');

export default function AccountsScreen() {
  const [selectedType, setSelectedType] = useState('Real');
  const [searchText, setSearchText] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAccountFormModal, setShowAccountFormModal] = useState(false);
  const [showAccountSettingsModal, setShowAccountSettingsModal] = useState(false);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showAccountDetailsModal, setShowAccountDetailsModal] = useState(false);
  const [selectedAccountType, setSelectedAccountType] = useState('Live Account');
  const [accountData, setAccountData] = useState(null);
  const [hasAccounts, setHasAccounts] = useState(false); // New state to track if accounts exist

  const accountTypes = ['Real', 'Demo', 'Archived'];

  const mockAccounts = [
    {
      id: 'Q21387313e',
      balance: '$00.0',
      pnl: '+0.00 (+0%)',
      accountId: 'Q21387313e',
      equity: '$00.0',
      leverage: '1:10',
      isPositive: true
    },
  ];

  const handleCreateAccount = () => {
    setShowCreateModal(true);
  };

  const handleCloseModal = () => {
    setShowCreateModal(false);
  };

  const handleCreateLiveAccount = () => {
    console.log('Create Live account pressed');
    setSelectedAccountType('Live Account');
    setShowCreateModal(false);
    setShowAccountFormModal(true);
  };

  const handleStartWithDemo = () => {
    console.log('Start with Demo pressed');
    setSelectedAccountType('Demo Account');
    setShowCreateModal(false);
    setShowAccountFormModal(true);
  };

  const handleCloseAccountFormModal = () => {
    setShowAccountFormModal(false);
  };

  const handleNextFromAccountForm = () => {
    console.log('Next pressed in account form');
    setShowAccountFormModal(false);
    setShowAccountSettingsModal(true);
  };

  const handleCloseAccountSettingsModal = () => {
    setShowAccountSettingsModal(false);
  };

  const handleNextFromAccountSettings = (data) => {
    console.log('Next pressed in account settings with data:', data);
    setAccountData(data);
    setShowAccountSettingsModal(false);
    setShowConfirmationModal(true);
  };

  const handleCloseConfirmationModal = () => {
    setShowConfirmationModal(false);
  };

  const handleConfirmAccount = () => {
    console.log('Account confirmed with data:', accountData);
    setShowConfirmationModal(false);
    setShowSuccessModal(true);
  };

  const handleAccountDetails = () => {
    console.log('Account Details pressed');
    setShowSuccessModal(false);
    setShowAccountDetailsModal(true);
  };

  const handleDashboard = () => {
    console.log('Dashboard pressed');
    setShowSuccessModal(false);
    setShowAccountDetailsModal(false);
    setHasAccounts(true); // Show accounts when dashboard is accessed
  };

  const handleCloseAccountDetails = () => {
    setShowAccountDetailsModal(false);
  };

  const handleDeposit = () => {
    console.log('Deposit pressed');
    setShowAccountDetailsModal(false);
    // Navigate to deposit screen
  };

  const renderAccountTypeButton = (type: string) => {
    const isSelected = selectedType === type;

    return (
      <TouchableOpacity
        key={type}
        onPress={() => setSelectedType(type)}
        style={{ flex: 1 }}
        activeOpacity={0.8}
      >
        {isSelected ? (
          <LinearGradient
            colors={['#4E3368', '#30124D']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              borderRadius: 10,
              marginVertical: 8,
              marginLeft: 12,
              alignItems: 'center',
              justifyContent: 'center',
              width: '80%',
            }}
          >
            <Text className="text-white text-sm py-2 font-medium">{type}</Text>
          </LinearGradient>
        ) : (
          <View
            style={{
              borderRadius: 12,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text className="text-gray-400 text-sm font-medium">{type}</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const AccountDashboardCard = ({ account }) => (
    <View className="bg-black rounded-2xl p-4 mb-4 border border-gray-800">
      <View className="flex-row justify-between items-center mb-4">
        <View className="flex-row items-baseline">
          <Text className="text-white text-3xl font-semibold">{account.balance}</Text>
          <Text className="text-gray-400 text-base ml-2 font-light">
            PnL <Text className="text-[#8CFF9F]">{account.pnl}</Text>
          </Text>
        </View>
        <TouchableOpacity className="px-4 py-2 flex-row items-center">
          <Image source={require('../assets/images/tradeNowIcon.png')} className="w-4 h-4" />
          <Text className="text-[#9070D1] text-sm font-medium ml-2">Trade Now</Text>
        </TouchableOpacity>
      </View>

      <View className="space-y-3">
        <View className="flex-row justify-between items-center">
          <Text className="text-gray-400 text-base">Account ID</Text>
          <View className="flex-row items-center">
            <Text className="text-white text-base mr-2">{account.accountId}</Text>
            <TouchableOpacity>
              <Image
                source={require('../assets/images/copyIcon.png')}
                className="w-4 h-4 opacity-60"
              />
            </TouchableOpacity>
          </View>
        </View>

        <View className="flex-row justify-between items-center">
          <Text className="text-gray-400 text-base">Equity</Text>
          <Text className="text-white text-base">{account.equity}</Text>
        </View>

        <View className="flex-row justify-between items-center">
          <Text className="text-gray-400 text-base">Leverage</Text>
          <Text className="text-white text-base">{account.leverage}</Text>
        </View>
      </View>
    </View>
  );

  const CreateAccountModal = () => (
    <Modal
      visible={showCreateModal}
      transparent={true}
      animationType="slide"
      onRequestClose={handleCloseModal}
    >
      <View className="flex-1 bg-black/50 justify-end">
        <View className="bg-black rounded-t-3xl px-5 pb-10 min-h-[38vh]">
          <View className="w-10 h-1 bg-purple-500 rounded-full self-center mb-5" />

          <TouchableOpacity
            onPress={handleCloseModal}
            className="self-end mb-5"
          >
            <Text className="text-white text-2xl font-bold">×</Text>
          </TouchableOpacity>

          <Text className="text-white text-xl font-bold text-center mb-2">
            Your trading journey is 2 steps away...
          </Text>

          <Text className="text-gray-400 text-base text-center mb-8">
            Choose your trade account type
          </Text>

          <View className="flex-1 flex-row justify-around">
            <TouchableOpacity onPress={handleCreateLiveAccount} activeOpacity={0.8} className='w-1/2'>
              <AccountCard
                header="*For Pro Traders"
                title="Create a new"
                subtitle="Live account"
                description="Deposit and trade profits"
                onPress={handleCreateLiveAccount}
              />
            </TouchableOpacity>

            <TouchableOpacity onPress={handleStartWithDemo} activeOpacity={0.8} className='w-1/2'>
              <AccountCard
                header="*For Beginners"
                title="Start"
                subtitle="with Demo"
                description="Trade with virtual capital"
                onPress={handleStartWithDemo}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <GradientBg>
      <Header
        userName="Zee"
        userId="A232121u"
        isVerified={false}
      />
      <View className="flex-1 px-6">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-white text-2xl font-bold">Accounts Overview</Text>
          <TouchableOpacity>
            <Image source={require('../assets/images/filterIcon.png')} className="w-6 h-6" />
          </TouchableOpacity>
        </View>

        <View className="flex-row items-center border border-gray-700 rounded-xl mb-4 overflow-hidden">
          {accountTypes.map((type) => renderAccountTypeButton(type))}
        </View>

        <View className="flex-row items-center bg-transparent border border-gray-700 border-1 rounded-full px-4 py-3 mb-6">
          <Image
            source={require('../assets/images/searchIcon.png')}
            className="w-5 h-5 mr-3 opacity-60"
          />
          <TextInput
            value={searchText}
            onChangeText={setSearchText}
            placeholder="Search account"
            placeholderTextColor="#9CA3AF"
            className="flex-1 text-white text-base"
          />
        </View>


        {hasAccounts ? (
          <View className="flex-1">
            {mockAccounts.map((account, index) => (
              <AccountDashboardCard key={index} account={account} />
            ))}
          </View>
        ) : (
          <View className="border border-gray-700 border-dashed rounded-lg p-8 mb-6">
            <Text className="text-gray-400 text-center text-lg font-medium mb-2">
              No Active accounts
            </Text>
            <Text className="text-gray-500 text-center text-sm mb-4">
              Create a new account or unarchive
            </Text>
            <TouchableOpacity onPress={handleCreateAccount}>
              <Text className="text-purple-400 text-center text-sm underline">
                + Create a new account
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <CreateAccountModal />

      <CreateAccount1
        visible={showAccountFormModal}
        onClose={handleCloseAccountFormModal}
        initialAccountType={selectedAccountType}
        onNext={handleNextFromAccountForm}
      />

      <CreateAccount2
        visible={showAccountSettingsModal}
        onClose={handleCloseAccountSettingsModal}
        onNext={handleNextFromAccountSettings}
      />

      <CreateAccount3
        visible={showConfirmationModal}
        onClose={handleCloseConfirmationModal}
        onConfirm={handleConfirmAccount}
        accountData={accountData}
      />

      <AccountSuccess
        visible={showSuccessModal}
        onAccountDetails={handleAccountDetails}
        onDashboard={handleDashboard}
      />

      <AccountDetailsModal
        visible={showAccountDetailsModal}
        onClose={handleCloseAccountDetails}
        onDeposit={handleDeposit}
        onDashboard={handleDashboard}
        accountData={accountData}
      />
    </GradientBg>
  );
}